'use client';

import { useEffect, useState } from 'react';
import { DollarSign, Zap, FileSpreadsheet } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CostData {
  totalCost: number;
  totalTokens: number;
  breakdown: {
    slideGeneration: { cost: number; tokens: number };
    designGuide: { cost: number; tokens: number };
    pptxConversion: { cost: number; tokens: number };
  };
}

interface PresentationCostDisplayProps {
  presentationId: string;
  className?: string;
  format?: 'simple' | 'detailed';
}

export function PresentationCostDisplay({ 
  presentationId, 
  className,
  format = 'simple' 
}: PresentationCostDisplayProps) {
  const [costData, setCostData] = useState<CostData | null>(null);
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  useEffect(() => {
    if (settings?.showCostInPresentations) {
      fetchCostData();
    }
  }, [presentationId, settings]);

  const fetchSettings = async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SLIDE_GENERATOR_API_URL || 'http://localhost:3001';
      const response = await fetch(`${baseUrl}/api/settings/admin`);
      const data = await response.json();
      if (data.success) {
        setSettings(data.data);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const fetchCostData = async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SLIDE_GENERATOR_API_URL || 'http://localhost:3001';
      const response = await fetch(`${baseUrl}/api/presentation-costs/batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ presentationIds: [presentationId] })
      });
      
      const data = await response.json();
      if (data.success && data.data[presentationId]) {
        setCostData(data.data[presentationId]);
      }
    } catch (error) {
      console.error('Error fetching cost data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!settings?.showCostInPresentations || loading || !costData) {
    return null;
  }

  const formatCost = (cost: number) => {
    if (cost < 0.01) return `$${cost.toFixed(4)}`;
    if (cost < 1) return `$${cost.toFixed(3)}`;
    return `$${cost.toFixed(2)}`;
  };

  const formatTokens = (tokens: number) => {
    if (tokens >= 1000) return `${(tokens / 1000).toFixed(1)}k`;
    return tokens.toString();
  };

  if (format === 'simple') {
    return (
      <div className={cn("flex items-center gap-4 text-xs", className)}>
        <div className="flex items-center gap-1 text-muted-foreground">
          <DollarSign className="w-3 h-3" />
          <span className="font-medium">{formatCost(costData.totalCost)}</span>
        </div>
        {settings.showTokenUsage && (
          <div className="flex items-center gap-1 text-muted-foreground">
            <Zap className="w-3 h-3" />
            <span>{formatTokens(costData.totalTokens)} tokens</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("space-y-2 text-xs", className)}>
      <div className="flex items-center justify-between font-medium">
        <span className="text-muted-foreground">Total Cost:</span>
        <span>{formatCost(costData.totalCost)}</span>
      </div>
      
      {settings.costDisplayFormat === 'detailed' && (
        <div className="space-y-1 pl-4 border-l-2 border-muted">
          <div className="flex items-center justify-between text-muted-foreground">
            <span>Slides:</span>
            <span>{formatCost(costData.breakdown.slideGeneration.cost)}</span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span>Design:</span>
            <span>{formatCost(costData.breakdown.designGuide.cost)}</span>
          </div>
          {costData.breakdown.pptxConversion.cost > 0 && settings.showPptxConversionCost && (
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="flex items-center gap-1">
                <FileSpreadsheet className="w-3 h-3" />
                PPTX:
              </span>
              <span>{formatCost(costData.breakdown.pptxConversion.cost)}</span>
            </div>
          )}
        </div>
      )}

      {settings.showTokenUsage && (
        <div className="flex items-center gap-1 text-muted-foreground pt-1">
          <Zap className="w-3 h-3" />
          <span>{formatTokens(costData.totalTokens)} total tokens</span>
        </div>
      )}
    </div>
  );
}