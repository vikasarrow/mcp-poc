/**
 * Simple Slides API - Read slides directly from file
 * Bypasses all Zustand store complexity
 */

import { NextRequest, NextResponse } from 'next/server';
import { readSlides, writeSlides, checkAndClearOldSession, addSlide, getCurrentPresentationSlides, setCurrentPresentation, addSlideWithPresentation } from '@/lib/slides/simple-slide-store';

export async function GET(request: NextRequest) {
  try {
    // Check for old session and clear if needed
    const slidesData = checkAndClearOldSession();
    
    // Check if we want presentation-specific slides
    const searchParams = request.nextUrl.searchParams;
    const presentationOnly = searchParams.get('presentationOnly') === 'true';
    
    if (presentationOnly || slidesData.currentPresentationId) {
      // Return only slides for current presentation
      const presentationSlides = getCurrentPresentationSlides();
      
      console.log('📡 [SlidesAPI] GET request - returning presentation slides:', {
        presentationId: slidesData.currentPresentationId,
        presentationSlides: presentationSlides.length,
        totalSlides: slidesData.count
      });
      
      return NextResponse.json({
        success: true,
        slides: presentationSlides,
        count: presentationSlides.length,
        lastUpdated: slidesData.lastUpdated,
        sessionId: slidesData.sessionId,
        currentPresentationId: slidesData.currentPresentationId,
        presentations: slidesData.presentations
      });
    }
    
    // Backward compatibility - return all slides
    console.log('📡 [SlidesAPI] GET request - returning all slides:', {
      count: slidesData.count,
      lastUpdated: slidesData.lastUpdated,
      sessionId: slidesData.sessionId
    });
    
    return NextResponse.json({
      success: true,
      ...slidesData
    });
  } catch (error) {
    console.error('❌ [SlidesAPI] Error reading slides:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to read slides',
      slides: [],
      count: 0,
      lastUpdated: new Date().toISOString()
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Handle presentation context setting
    if (body.action === 'setPresentation') {
      console.log('📡 [SlidesAPI] Setting current presentation:', {
        presentationId: body.presentationId,
        title: body.title
      });
      
      setCurrentPresentation(body.presentationId, body.title);
      
      // Also load slides from database for this presentation
      try {
        // Use the Prisma client directly instead of making an HTTP request
        const { PrismaClient } = require('@/generated/prisma-slide-generator');
        const prisma = new PrismaClient({
          log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
        });
        
        const presentation = await prisma.presentation.findUnique({
          where: { id: body.presentationId },
          include: {
            slides: {
              orderBy: { slideOrder: 'asc' }
            }
          }
        });
        
        if (presentation && presentation.slides) {
          console.log('📡 [SlidesAPI] Loading slides from database:', {
            presentationId: body.presentationId,
            slideCount: presentation.slides.length
          });
          
          // Clear existing slides and add database slides to the store
          const currentData = readSlides();
          const newSlides = presentation.slides.map((slide: any, index: number) => {
            // Parse metadata if it's a string
            let metadata = slide.metadata;
            if (typeof metadata === 'string') {
              try {
                metadata = JSON.parse(metadata);
              } catch (e) {
                metadata = {};
              }
            }
            
            return {
              id: slide.id,
              html: slide.htmlContent || slide.content || '', // Support both property names
              title: metadata?.title || `Slide ${slide.slideOrder + 1}`,
              type: metadata?.type || 'presentation',
              generatedAt: slide.createdAt,
              presentationId: body.presentationId,
              slideOrder: slide.slideOrder
            };
          });
          
          // Update the store with database slides
          writeSlides({
            ...currentData,
            slides: newSlides,
            count: newSlides.length,
            currentPresentationId: body.presentationId
          });
          
          console.log('📡 [SlidesAPI] Loaded presentation slides into store');
        }
        
        await prisma.$disconnect();
      } catch (error) {
        console.error('📡 [SlidesAPI] Error loading slides from database:', error);
      }
      
      return NextResponse.json({
        success: true,
        message: 'Current presentation set',
        presentationId: body.presentationId
      });
    }
    
    // Handle placeholder removal
    if (body.action === 'removePlaceholder') {
      console.log('📡 [SlidesAPI] Removing placeholder:', {
        toolCallId: body.toolCallId,
        toolCallIdType: typeof body.toolCallId,
        toolCallIdValue: JSON.stringify(body.toolCallId)
      });
      
      const data = readSlides();
      const beforeCount = data.slides.length;
      const placeholders = data.slides.filter(s => s.isPlaceholder && s.toolCallId === body.toolCallId);
      
      console.log('📡 [SlidesAPI] Slide toolCallIds in store:', 
        data.slides.map(s => ({ 
          id: s.id, 
          isPlaceholder: s.isPlaceholder, 
          toolCallId: s.toolCallId,
          toolCallIdType: typeof s.toolCallId,
          toolCallIdMatch: s.toolCallId === body.toolCallId
        }))
      );
      
      console.log('📡 [SlidesAPI] Found placeholders to remove:', {
        placeholderCount: placeholders.length,
        totalSlides: beforeCount,
        placeholderIds: placeholders.map(p => p.id)
      });
      
      const filtered = data.slides.filter(s => 
        !(s.isPlaceholder && s.toolCallId === body.toolCallId)
      );
      
      writeSlides({
        ...data,
        slides: filtered,
        count: filtered.length
      });
      
      console.log('📡 [SlidesAPI] Placeholder removal complete:', {
        beforeCount,
        afterCount: filtered.length,
        removed: beforeCount - filtered.length
      });
      
      return NextResponse.json({
        success: true,
        message: 'Placeholder removed',
        removed: beforeCount - filtered.length
      });
    }
    
    // Handle slide addition
    const slideData = body;
    
    console.log('📡 [SlidesAPI] POST request - adding slide:', {
      id: slideData.id,
      title: slideData.title,
      presentationId: slideData.presentationId,
      htmlLength: slideData.html?.length || 0,
      isPlaceholder: slideData.isPlaceholder,
      toolCallId: slideData.toolCallId,
      toolCallIdType: typeof slideData.toolCallId
    });
    
    // Add slide with presentation context
    if (slideData.presentationId) {
      addSlideWithPresentation(slideData, slideData.presentationId);
    } else {
      // Backward compatibility
      addSlide(slideData);
    }
    
    console.log('✅ [SlidesAPI] Added slide to simple store successfully');
    
    return NextResponse.json({
      success: true,
      message: 'Slide added successfully',
      slideId: slideData.id,
      presentationId: slideData.presentationId
    });
  } catch (error) {
    console.error('❌ [SlidesAPI] Error in POST:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to process request'
    }, { status: 500 });
  }
}