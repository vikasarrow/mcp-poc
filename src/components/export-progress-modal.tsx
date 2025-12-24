'use client';

import React from 'react';
import { CheckCircle2, Loader2, FileText, Code, Package, Sparkles, Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExportProgressModalProps {
  isOpen: boolean;
  totalSlides: number;
  currentSlide: number;
  currentStep: 'preparing' | 'processing' | 'generating' | 'assembling' | 'finalizing' | 'complete';
  slideTitle?: string;
  error?: string;
  subProgress?: number;
  downloadData?: { data: string; filename: string } | null;
  onDownload?: () => void;
  onClose?: () => void;
}

export function ExportProgressModal({
  isOpen,
  totalSlides,
  currentSlide,
  currentStep,
  slideTitle,
  error,
  subProgress = 0,
  downloadData,
  onDownload,
  onClose
}: ExportProgressModalProps) {
  if (!isOpen) return null;

  // Calculate smooth linear progress
  let progress = 0;
  
  if (currentStep === 'preparing') {
    progress = 5;
  } else if (currentStep === 'processing' || currentStep === 'generating') {
    // Each slide takes up a portion of 10-85%
    const slideProgress = totalSlides > 0 ? ((currentSlide - 1) / totalSlides) * 75 : 0;
    const baseProgress = currentStep === 'processing' ? 10 : 15;
    progress = baseProgress + slideProgress;
    
    // Add a bit more for generating step
    if (currentStep === 'generating' && currentSlide > 0) {
      progress += (currentSlide / totalSlides) * 5;
    }
  } else if (currentStep === 'assembling') {
    progress = 90;
  } else if (currentStep === 'finalizing') {
    progress = 95;
  } else if (currentStep === 'complete') {
    progress = 100;
  }
  
  // Smooth out the progress
  progress = Math.round(progress);
  
  const getStepDescription = (stepId: string) => {
    switch (stepId) {
      case 'preparing':
        return 'Initializing PPTX service...';
      case 'processing':
        if (currentSlide > 0) {
          return `Analyzing slide ${currentSlide} of ${totalSlides}: "${slideTitle || `Slide ${currentSlide}`}"`;
        }
        return `Processing ${totalSlides} slides...`;
      case 'generating':
        if (currentSlide > 0) {
          return `AI is generating PowerPoint code for slide ${currentSlide}...`;
        }
        return 'AI is creating PowerPoint code...';
      case 'assembling':
        return 'Building final PowerPoint file...';
      case 'finalizing':
        return 'Adding finishing touches...';
      case 'complete':
        return 'Your presentation is ready!';
      default:
        return '';
    }
  };

  const stepList = [
    { id: 'preparing', label: 'Preparing export', icon: FileText },
    { id: 'processing', label: 'Processing slides', icon: Loader2 },
    { id: 'generating', label: 'Generating PPTX code', icon: Code },
    { id: 'assembling', label: 'Assembling presentation', icon: Package },
    { id: 'finalizing', label: 'Finalizing', icon: Sparkles },
    { id: 'complete', label: 'Complete!', icon: CheckCircle2 }
  ];

  const currentStepIndex = stepList.findIndex(s => s.id === currentStep);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      
      {/* Modal with glassmorphism */}
      <div className="relative bg-white/10 dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 border border-white/20 dark:border-gray-800/50">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            Exporting to PowerPoint
          </h2>
          <p className="text-white/70">
            Using AI to create pixel-perfect slides
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-white/60 mb-2">
            <span>Progress</span>
            <span className="font-medium text-white">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          {slideTitle && currentStep === 'processing' && (
            <p className="text-sm text-white/60 mt-2 truncate">
              Current slide: {slideTitle}
            </p>
          )}
        </div>

        {/* Steps */}
        <div className="space-y-3 mb-6">
          {stepList.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStepIndex;
            const isComplete = index < currentStepIndex;
            
            return (
              <div 
                key={step.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  isActive ? 'bg-white/20 backdrop-blur border border-white/30' :
                  isComplete ? 'opacity-80' : 'opacity-40'
                }`}
              >
                <div className={`flex-shrink-0 ${isActive && step.id !== 'complete' ? 'animate-spin' : ''}`}>
                  <Icon className={`h-5 w-5 ${
                    isActive ? 'text-white' :
                    isComplete ? 'text-green-400' :
                    'text-white/50'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${
                    isActive ? 'text-white' :
                    'text-white/70'
                  }`}>
                    {step.label}
                  </div>
                  {isActive && (
                    <div className="text-sm text-white/60">
                      {getStepDescription(step.id)}
                    </div>
                  )}
                </div>
                {isComplete && (
                  <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-500/20 backdrop-blur border border-red-500/30 rounded-lg p-4 mb-4">
            <p className="text-sm text-red-200">{error}</p>
          </div>
        )}

        {/* Fun fact or tip */}
        {!error && currentStep !== 'complete' && (
          <div className="text-center">
            <p className="text-sm text-white/50 italic">
              💡 Tip: Our AI achieves 99% visual accuracy using advanced gradient simulation
            </p>
          </div>
        )}

        {/* Complete state with download button */}
        {currentStep === 'complete' && !error && downloadData && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur border border-green-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg">
                      {downloadData.filename}
                    </h3>
                    <p className="text-sm text-white/60">
                      PowerPoint presentation ready
                    </p>
                  </div>
                </div>
              </div>
              
              <Button
                onClick={onDownload}
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
              >
                <Download className="h-5 w-5 mr-2" />
                Download Presentation
              </Button>
            </div>
            
            <Button
              onClick={onClose}
              variant="ghost"
              className="w-full text-white/70 hover:text-white hover:bg-white/10"
            >
              Close
            </Button>
          </div>
        )}
        
        {/* Regular complete state without download data */}
        {currentStep === 'complete' && !error && !downloadData && (
          <div className="text-center">
            <p className="text-green-400 font-medium">
              ✨ Your presentation is ready!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}