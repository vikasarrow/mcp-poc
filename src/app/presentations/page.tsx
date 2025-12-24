'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, FileText, Calendar, Trash2, Eye, Presentation } from 'lucide-react';
import { format } from 'date-fns';
import { PresentationCostDisplay } from '@/components/presentation-cost-display';

interface Presentation {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  metadata?: any;
  _count?: {
    slides: number;
  };
  firstSlide?: {
    htmlContent: string;
  };
}

const ITEMS_PER_PAGE = 12;

export default function PresentationsPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [displayedPresentations, setDisplayedPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchPresentations();
  }, []);

  useEffect(() => {
    // Update displayed presentations when page changes
    const start = 0;
    const end = page * ITEMS_PER_PAGE;
    setDisplayedPresentations(presentations.slice(start, end));
  }, [presentations, page]);

  const fetchPresentations = async () => {
    try {
      const response = await fetch('/api/presentations');
      if (!response.ok) throw new Error('Failed to fetch presentations');
      const data = await response.json();
      setPresentations(data);
      setDisplayedPresentations(data.slice(0, ITEMS_PER_PAGE));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setPage(prev => prev + 1);
      setLoadingMore(false);
    }, 300);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      const response = await fetch(`/api/presentations/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete presentation');
      
      // Refresh the list
      fetchPresentations();
    } catch (err) {
      alert('Failed to delete presentation');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-50 dark:from-[#0a0a0a] dark:to-[#000000] relative overflow-hidden">
      {/* Background elements for glass effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Presentations</h1>
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 backdrop-blur-sm bg-primary/20 text-primary rounded-xl hover:bg-primary/30 transition-all duration-200 border border-primary/20"
        >
          <Plus className="w-5 h-5" />
          New Presentation
        </Link>
      </div>

      {presentations.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            No presentations yet
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Create your first presentation to get started
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 backdrop-blur-sm bg-primary/20 text-primary rounded-xl hover:bg-primary/30 transition-all duration-200 border border-primary/20"
          >
            <Plus className="w-5 h-5" />
            Create Presentation
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedPresentations.map((presentation) => (
            <div
              key={presentation.id}
              className="group relative overflow-hidden rounded-xl transition-all duration-200 hover:scale-[1.02]"
            >
              {/* Glass morphism container matching chatbox */}
              <div className="backdrop-blur-md shadow-lg dark:bg-muted/20 bg-muted/40 border-dashed border border-muted hover:border-muted-foreground transition-all duration-200 rounded-xl overflow-hidden">
              {/* Thumbnail Preview Area */}
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                {presentation.firstSlide ? (
                  <iframe
                    srcDoc={`<!DOCTYPE html>
                    <html>
                    <head>
                      <meta charset="UTF-8">
                      <script src="https://cdn.tailwindcss.com"></script>
                      <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
                      <style>
                        body { 
                          margin: 0; 
                          padding: 0; 
                          overflow: hidden;
                          width: 1920px;
                          height: 1080px;
                          background: white;
                        }
                        /* Disable animations and interactions */
                        *, *::before, *::after { 
                          animation-duration: 0s !important; 
                          transition-duration: 0s !important;
                          pointer-events: none !important;
                        }
                      </style>
                    </head>
                    <body>
                      ${presentation.firstSlide.htmlContent}
                    </body>
                    </html>`}
                    className="absolute inset-0 w-full h-full border-0 pointer-events-none"
                    style={{
                      transform: 'scale(0.25)',
                      transformOrigin: 'top left',
                      width: '400%',
                      height: '400%'
                    }}
                    sandbox="allow-scripts allow-same-origin"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                    <div className="text-center">
                      <Presentation className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">No slides</p>
                    </div>
                  </div>
                )}
                
                {/* Overlay with slide count */}
                <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-white text-xs">
                  {presentation._count?.slides || 0} slides
                </div>
              </div>
              
              {/* Content Area */}
              <div className="p-4 space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                  {presentation.title}
                </h3>
                
                {/* Description with consistent height */}
                <div className="min-h-[2.5rem]">
                  {presentation.description ? (
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                      {presentation.description}
                    </p>
                  ) : (
                    <p className="text-gray-400 dark:text-gray-500 text-sm italic">
                      No description provided
                    </p>
                  )}
                </div>
                
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {(() => {
                      try {
                        if (presentation.createdAt) {
                          const date = new Date(presentation.createdAt);
                          return format(date, 'MMM d, yyyy');
                        }
                        return 'Unknown date';
                      } catch (e) {
                        console.error('Date formatting error:', e);
                        return 'Invalid date';
                      }
                    })()}
                  </span>
                </div>
                
                {/* Cost Display */}
                <PresentationCostDisplay 
                  presentationId={presentation.id} 
                  format="simple"
                  className="border-t pt-2 mt-2"
                />
                
                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Link
                    href={`/presentations/${presentation.id}`}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-colors backdrop-blur-sm"
                  >
                    <Eye className="w-4 h-4" />
                    <span className="text-sm font-medium">View</span>
                  </Link>
                  <button
                    onClick={() => handleDelete(presentation.id, presentation.title)}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded-xl transition-colors backdrop-blur-sm"
                    title="Delete presentation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Load More Button */}
      {!loading && displayedPresentations.length < presentations.length && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="px-6 py-3 bg-white/20 dark:bg-white/10 backdrop-blur-sm text-gray-700 dark:text-white rounded-lg hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-200 border border-white/20 flex items-center gap-2"
          >
            {loadingMore ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-700 dark:border-white"></div>
                Loading...
              </>
            ) : (
              <>
                Load More
                <span className="text-sm opacity-70">
                  ({displayedPresentations.length} of {presentations.length})
                </span>
              </>
            )}
          </button>
        </div>
      )}
      </div>
    </div>
  );
}