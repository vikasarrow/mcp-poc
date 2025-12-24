'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface AdminSettings {
  showCostInPresentations: boolean;
  showTokenUsage: boolean;
  showPptxConversionCost: boolean;
  costDisplayFormat: 'simple' | 'detailed';
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettings>({
    showCostInPresentations: true,
    showTokenUsage: true,
    showPptxConversionCost: true,
    costDisplayFormat: 'detailed'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SLIDE_GENERATOR_API_URL || 'http://localhost:3001';
      const response = await fetch(`${baseUrl}/api/settings/admin`);
      const data = await response.json();
      if (data.success) {
        setSettings(data.data);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SLIDE_GENERATOR_API_URL || 'http://localhost:3001';
      const response = await fetch(`${baseUrl}/api/settings/admin`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      
      const data = await response.json();
      if (data.success) {
        toast.success('Settings saved successfully');
      } else {
        throw new Error(data.error || 'Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = (key: keyof AdminSettings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Admin Settings</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Cost Display Settings</CardTitle>
          <CardDescription>
            Configure how AI token usage costs are displayed throughout the application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-cost-presentations">
                Show Cost in Presentations List
              </Label>
              <p className="text-sm text-muted-foreground">
                Display total AI costs for creating slides and design guides in the presentations list
              </p>
            </div>
            <Switch
              id="show-cost-presentations"
              checked={settings.showCostInPresentations}
              onCheckedChange={() => handleToggle('showCostInPresentations')}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-token-usage">
                Show Token Usage
              </Label>
              <p className="text-sm text-muted-foreground">
                Display token counts alongside cost information
              </p>
            </div>
            <Switch
              id="show-token-usage"
              checked={settings.showTokenUsage}
              onCheckedChange={() => handleToggle('showTokenUsage')}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-pptx-cost">
                Show PPTX Conversion Cost
              </Label>
              <p className="text-sm text-muted-foreground">
                Display the AI cost for converting presentations to PowerPoint format
              </p>
            </div>
            <Switch
              id="show-pptx-cost"
              checked={settings.showPptxConversionCost}
              onCheckedChange={() => handleToggle('showPptxConversionCost')}
            />
          </div>

          <div className="space-y-2">
            <Label>Cost Display Format</Label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="simple"
                  checked={settings.costDisplayFormat === 'simple'}
                  onChange={(e) => setSettings(prev => ({ ...prev, costDisplayFormat: 'simple' }))}
                  className="w-4 h-4"
                />
                <span className="text-sm">Simple (Total cost only)</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="detailed"
                  checked={settings.costDisplayFormat === 'detailed'}
                  onChange={(e) => setSettings(prev => ({ ...prev, costDisplayFormat: 'detailed' }))}
                  className="w-4 h-4"
                />
                <span className="text-sm">Detailed (Cost breakdown by component)</span>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button variant="outline" onClick={loadSettings} disabled={saving}>
          Reset
        </Button>
        <Button onClick={saveSettings} disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Settings'
          )}
        </Button>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Token Tracking Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            View detailed analytics and cost breakdowns in the token tracking dashboard
          </p>
          <Button asChild variant="outline">
            <a href="http://localhost:3003/dashboard" target="_blank" rel="noopener noreferrer">
              Open Dashboard
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}