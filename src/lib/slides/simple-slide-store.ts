/**
 * SIMPLE SLIDE STORE - No Zustand, no persistence, no complexity
 * Just writes slides to a file and reads them back
 */

import fs from 'fs';
import path from 'path';

const SLIDES_FILE = path.join(process.cwd(), 'tmp', 'current-slides.json');

export interface SimpleSlide {
  id: string;
  html: string;
  title?: string;
  type?: string;
  generatedAt: string;
  presentationId?: string; // Add presentation context
  isPlaceholder?: boolean;
  toolCallId?: string; // For matching placeholders with final slides
}

export interface SlidesData {
  slides: SimpleSlide[];
  lastUpdated: string;
  count: number;
  sessionId?: string;
  sessionStartTime?: string;
  currentPresentationId?: string; // Track current active presentation
  presentations?: { [key: string]: { title: string; createdAt: string } }; // Track all presentations
}

// Ensure tmp directory exists
function ensureTmpDir() {
  const tmpDir = path.dirname(SLIDES_FILE);
  if (!fs.existsSync(tmpDir)) {
    fs.mkdirSync(tmpDir, { recursive: true });
  }
}

// Read slides from file
export function readSlides(): SlidesData {
  ensureTmpDir();
  
  try {
    if (fs.existsSync(SLIDES_FILE)) {
      const data = fs.readFileSync(SLIDES_FILE, 'utf8');
      const parsed = JSON.parse(data);
      console.log('📖 [SimpleSlideStore] Read slides from file:', {
        count: parsed.slides?.length || 0,
        lastUpdated: parsed.lastUpdated
      });
      return parsed;
    }
  } catch (error) {
    console.error('❌ [SimpleSlideStore] Error reading slides:', error);
  }
  
  // Return empty state if file doesn't exist or error
  return {
    slides: [],
    lastUpdated: new Date().toISOString(),
    count: 0
  };
}

// Write slides to file
export function writeSlides(slidesData: SlidesData) {
  ensureTmpDir();
  
  try {
    const dataToWrite = {
      ...slidesData,
      lastUpdated: new Date().toISOString(),
      count: slidesData.slides.length
    };
    
    fs.writeFileSync(SLIDES_FILE, JSON.stringify(dataToWrite, null, 2));
    console.log('💾 [SimpleSlideStore] Wrote slides to file:', {
      count: dataToWrite.count,
      slideTitles: dataToWrite.slides.map(s => s.title || s.id)
    });
    
    return dataToWrite;
  } catch (error) {
    console.error('❌ [SimpleSlideStore] Error writing slides:', error);
    throw error;
  }
}

// Add a single slide
export function addSlide(slide: SimpleSlide) {
  const current = readSlides();
  
  // Check if this is replacing a placeholder
  let newSlides = [...current.slides];
  let placeholderIndex = -1;
  
  // If the slide has a toolCallId, find the placeholder with that toolCallId
  if (slide.toolCallId) {
    placeholderIndex = newSlides.findIndex(s => s.isPlaceholder && s.toolCallId === slide.toolCallId);
    if (placeholderIndex !== -1) {
      console.log('💾 [SimpleSlideStore] Found placeholder to replace by toolCallId:', {
        toolCallId: slide.toolCallId,
        placeholderIndex,
        placeholderId: newSlides[placeholderIndex].id
      });
    }
  } else if (slide.presentationId && !slide.isPlaceholder) {
    // If no toolCallId, find the oldest placeholder for this presentation
    const placeholderIndices = newSlides
      .map((s, i) => s.isPlaceholder && s.presentationId === slide.presentationId ? i : -1)
      .filter(i => i !== -1);
    
    if (placeholderIndices.length > 0) {
      // Find the oldest placeholder by comparing generation times
      placeholderIndex = placeholderIndices.reduce((oldestIdx, idx) => {
        const oldestTime = new Date(newSlides[oldestIdx].generatedAt).getTime();
        const currentTime = new Date(newSlides[idx].generatedAt).getTime();
        return currentTime < oldestTime ? idx : oldestIdx;
      });
      
      console.log('💾 [SimpleSlideStore] Found oldest placeholder to replace (fallback):', {
        presentationId: slide.presentationId,
        placeholderIndex,
        placeholderId: newSlides[placeholderIndex].id
      });
    }
  }
  
  // If we found a placeholder to replace, replace it at the same position
  if (placeholderIndex !== -1) {
    newSlides[placeholderIndex] = slide;
    console.log('💾 [SimpleSlideStore] Replaced placeholder at index:', placeholderIndex);
  } else {
    // No placeholder found, remove any existing slide with same ID and append
    newSlides = newSlides.filter(s => s.id !== slide.id);
    newSlides.push(slide);
    console.log('💾 [SimpleSlideStore] Added new slide at end');
  }
  
  // Update the slides data
  const updated = {
    slides: newSlides,
    lastUpdated: new Date().toISOString(),
    count: newSlides.length
  };
  
  writeSlides(updated);
  console.log('➕ [SimpleSlideStore] Added slide:', {
    id: slide.id,
    title: slide.title,
    htmlLength: slide.html.length,
    totalSlides: updated.count,
    position: placeholderIndex !== -1 ? placeholderIndex : newSlides.length - 1
  });
  
  return updated;
}

// Clear all slides
export function clearSlides() {
  const empty = {
    slides: [],
    lastUpdated: new Date().toISOString(),
    count: 0
  };
  
  writeSlides(empty);
  console.log('🗑️ [SimpleSlideStore] Cleared all slides');
  return empty;
}

// Get slide count
export function getSlideCount(): number {
  const data = readSlides();
  return data.count;
}

// Check if slides are from current session, clear if not
export function checkAndClearOldSession(): SlidesData {
  const data = readSlides();
  
  // Only check time-based expiry, not session ID (since each server restart generates new IDs)
  const sessionExpiry = 2 * 60 * 60 * 1000; // 2 hours (more generous)
  const now = new Date().getTime();
  const sessionStartTime = data.sessionStartTime ? new Date(data.sessionStartTime).getTime() : 0;
  
  // Only clear if slides are more than 2 hours old
  if (data.sessionStartTime && (now - sessionStartTime) > sessionExpiry) {
    console.log('🔄 [SimpleSlideStore] Clearing slides from expired session:', {
      timeSinceSession: Math.round((now - sessionStartTime) / 1000 / 60) + ' minutes ago',
      expiryThreshold: '120 minutes'
    });
    
    const newSession = {
      slides: [],
      lastUpdated: new Date().toISOString(),
      count: 0,
      sessionId: generateSessionId(),
      sessionStartTime: new Date().toISOString()
    };
    
    writeSlides(newSession);
    return newSession;
  }
  
  // If no session info exists, initialize it but keep existing slides
  if (!data.sessionId || !data.sessionStartTime) {
    const updatedData = {
      ...data,
      sessionId: generateSessionId(),
      sessionStartTime: new Date().toISOString()
    };
    writeSlides(updatedData);
    return updatedData;
  }
  
  return data;
}

// Generate a simple session ID based on time
function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Set the current active presentation
export function setCurrentPresentation(presentationId: string, title?: string) {
  const data = readSlides();
  
  // Initialize presentations object if it doesn't exist
  if (!data.presentations) {
    data.presentations = {};
  }
  
  // Add presentation to tracking if not exists
  if (!data.presentations[presentationId]) {
    data.presentations[presentationId] = {
      title: title || `Presentation ${presentationId}`,
      createdAt: new Date().toISOString()
    };
  }
  
  data.currentPresentationId = presentationId;
  writeSlides(data);
  
  console.log('🎯 [SimpleSlideStore] Set current presentation:', {
    presentationId,
    title: data.presentations[presentationId].title
  });
  
  return data;
}

// Get slides for current presentation only
export function getCurrentPresentationSlides(): SimpleSlide[] {
  const data = readSlides();
  
  if (!data.currentPresentationId) {
    console.log('⚠️ [SimpleSlideStore] No current presentation set');
    return [];
  }
  
  const presentationSlides = data.slides.filter(s => s.presentationId === data.currentPresentationId);
  
  console.log('📊 [SimpleSlideStore] Getting slides for current presentation:', {
    presentationId: data.currentPresentationId,
    totalSlides: data.slides.length,
    presentationSlides: presentationSlides.length
  });
  
  return presentationSlides;
}

// Add slide with presentation context
export function addSlideWithPresentation(slide: SimpleSlide, presentationId?: string) {
  const current = readSlides();
  
  // Use provided presentationId or current one
  const targetPresentationId = presentationId || current.currentPresentationId;
  
  if (!targetPresentationId) {
    console.error('❌ [SimpleSlideStore] No presentation context for slide');
    // For backward compatibility, still add the slide
  }
  
  // Ensure slide has presentation context AND preserve all properties including toolCallId
  const slideWithPresentation = {
    ...slide,
    presentationId: targetPresentationId
  };
  
  // Check if this is replacing a placeholder
  let newSlides = [...current.slides];
  let placeholderIndex = -1;
  
  // If the slide has a toolCallId, find the placeholder with that toolCallId
  if (slide.toolCallId) {
    placeholderIndex = newSlides.findIndex(s => s.isPlaceholder && s.toolCallId === slide.toolCallId);
    if (placeholderIndex !== -1) {
      console.log('💾 [SimpleSlideStore] Found placeholder to replace by toolCallId:', {
        toolCallId: slide.toolCallId,
        placeholderIndex,
        placeholderId: newSlides[placeholderIndex].id
      });
    }
  } else if (targetPresentationId && !slide.isPlaceholder) {
    // If no toolCallId, find the oldest placeholder for this presentation
    const placeholderIndices = newSlides
      .map((s, i) => s.isPlaceholder && s.presentationId === targetPresentationId ? i : -1)
      .filter(i => i !== -1);
    
    if (placeholderIndices.length > 0) {
      // Find the oldest placeholder by comparing generation times
      placeholderIndex = placeholderIndices.reduce((oldestIdx, idx) => {
        const oldestTime = new Date(newSlides[oldestIdx].generatedAt).getTime();
        const currentTime = new Date(newSlides[idx].generatedAt).getTime();
        return currentTime < oldestTime ? idx : oldestIdx;
      });
      
      console.log('💾 [SimpleSlideStore] Found oldest placeholder to replace (fallback):', {
        presentationId: targetPresentationId,
        placeholderIndex,
        placeholderId: newSlides[placeholderIndex].id
      });
    }
  }
  
  // If we found a placeholder to replace, replace it at the same position
  if (placeholderIndex !== -1) {
    newSlides[placeholderIndex] = slideWithPresentation;
    console.log('💾 [SimpleSlideStore] Replaced placeholder at index:', placeholderIndex);
  } else {
    // No placeholder found, remove any existing slide with same ID and append
    newSlides = newSlides.filter(s => s.id !== slide.id);
    newSlides.push(slideWithPresentation);
    console.log('💾 [SimpleSlideStore] Added new slide at end');
  }
  
  // Debug: Log all slides to see what's being saved
  console.log('🔍 [SimpleSlideStore] All slides after update:', 
    newSlides.map(s => ({
      id: s.id,
      isPlaceholder: s.isPlaceholder,
      toolCallId: s.toolCallId,
      hasToolCallId: !!s.toolCallId
    }))
  );
  
  const updated = {
    ...current,
    slides: newSlides,
    lastUpdated: new Date().toISOString(),
    count: newSlides.length
  };
  
  // Log the actual slide being saved
  console.log('💾 [SimpleSlideStore] Slide object being saved:', {
    id: slideWithPresentation.id,
    hasToolCallId: !!slideWithPresentation.toolCallId,
    toolCallId: slideWithPresentation.toolCallId,
    isPlaceholder: slideWithPresentation.isPlaceholder,
    currentSlideCount: current.slides.length,
    newSlideCount: newSlides.length
  });
  
  writeSlides(updated);
  console.log('➕ [SimpleSlideStore] Added slide with presentation context:', {
    id: slide.id,
    title: slide.title,
    presentationId: targetPresentationId,
    totalSlides: updated.count,
    toolCallId: slide.toolCallId,
    replacedPlaceholder: slide.toolCallId ? 'yes' : 'no'
  });
  
  return updated;
} 