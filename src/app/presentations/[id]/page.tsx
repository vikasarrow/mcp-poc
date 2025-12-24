'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PresentationViewer } from '@/components/presentation-viewer';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Slide {
  id: string;
  html: string;
  title?: string;
  type?: string;
  generatedAt: string;
}

interface Presentation {
  id: string;
  title: string;
  description?: string;
  slides?: Slide[];
}

export default function PresentationPage() {
  const params = useParams();
  const router = useRouter();
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.id) {
      fetchPresentation(params.id as string);
    }
  }, [params.id]);

  const fetchPresentation = async (id: string) => {
    try {
      // Fetch presentation details
      const presResponse = await fetch(`/api/presentations/${id}`);
      if (!presResponse.ok) throw new Error('Failed to fetch presentation');
      const presData = await presResponse.json();
      setPresentation(presData);

      // Fetch slides
      const slidesResponse = await fetch(`/api/presentations/${id}/slides`);
      if (!slidesResponse.ok) throw new Error('Failed to fetch slides');
      const slidesData = await slidesResponse.json();
      
      // Transform slides to match PresentationViewer format
      const transformedSlides = slidesData.map((slide: any) => ({
        id: slide.id,
        html: slide.content,
        title: slide.title || `Slide ${slide.slideNumber}`,
        type: slide.type,
        generatedAt: slide.createdAt
      }));
      
      setSlides(transformedSlides);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    router.push('/presentations');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !presentation) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-red-600 mb-4">Error: {error || 'Presentation not found'}</div>
        <Link 
          href="/presentations"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to presentations
        </Link>
      </div>
    );
  }

  if (slides.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-gray-600 dark:text-gray-400 mb-4">No slides in this presentation</div>
        <Link 
          href="/presentations"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to presentations
        </Link>
      </div>
    );
  }

  return (
    <PresentationViewer 
      slides={slides} 
      initialSlideIndex={0}
      onClose={handleClose}
      presentationTitle={presentation.title}
    />
  );
}