"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';
import { Loader2, Save, ArrowLeft, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { getModelPricing, formatCost } from '@/config/model-pricing';

interface ModelOption {
  id: string;
  name: string;
  description: string;
}

interface SlideAgentConfig {
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

interface PptxConversionConfig {
  provider: string;
  model: string;
}

export default function SlideSettingsPage() {
  const [config, setConfig] = useState<SlideAgentConfig>({
    provider: 'anthropic',
    model: 'claude-sonnet-4-20250514',
    temperature: 0.8,
    maxTokens: 4000
  });
  const [pptxConfig, setPptxConfig] = useState<PptxConversionConfig>({
    provider: 'openai',
    model: 'gpt-4.1-mini'
  });
  const [slideAgentModels, setSlideAgentModels] = useState<Record<string, ModelOption[]>>({});
  const [pptxAgentModels, setPptxAgentModels] = useState<Record<string, ModelOption[]>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const response = await fetch('/api/slide-agent-config');
      const data = await response.json();
      if (data.success) {
        setConfig(data.config);
        if (data.pptxConfig) {
          setPptxConfig(data.pptxConfig);
        }
        if (data.availableModels) {
          setSlideAgentModels(data.availableModels.slideAgent || {});
          setPptxAgentModels(data.availableModels.pptxAgent || {});
        }
      }
    } catch (error) {
      console.error('Failed to fetch config:', error);
      toast.error("Failed to load configuration");
    } finally {
      setLoading(false);
    }
  };

  const saveConfig = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/slide-agent-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config, pptxConfig })
      });
      
      const data = await response.json();
      if (data.success) {
        toast.success("Configuration saved successfully");
      } else {
        throw new Error(data.error || 'Failed to save');
      }
    } catch (error) {
      console.error('Failed to save config:', error);
      toast.error("Failed to save configuration");
    } finally {
      setSaving(false);
    }
  };

  const handleProviderChange = (provider: string) => {
    const models = slideAgentModels[provider] || [];
    setConfig({
      ...config,
      provider,
      model: models[0]?.id || ''
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const currentSlideModels = slideAgentModels[config.provider] || [];
  const currentPptxModels = pptxAgentModels[pptxConfig.provider] || [];

  return (
    <div className="container max-w-2xl mx-auto py-8 px-4">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Chat
        </Link>
      </div>

      <div className="space-y-6">
      {/* Slide Generation Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Slide Generation AI Configuration</CardTitle>
          <CardDescription>
            Configure the AI model used for generating presentation slides
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Provider Selection */}
          <div className="space-y-2">
            <Label htmlFor="provider">AI Provider</Label>
            <Select value={config.provider} onValueChange={handleProviderChange}>
              <SelectTrigger id="provider">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">
                  <div className="flex items-center">
                    <span className="font-medium">OpenAI</span>
                    <span className="ml-2 text-muted-foreground text-sm">(GPT-4 models)</span>
                  </div>
                </SelectItem>
                <SelectItem value="anthropic">
                  <div className="flex items-center">
                    <span className="font-medium">Anthropic</span>
                    <span className="ml-2 text-muted-foreground text-sm">(Claude models)</span>
                  </div>
                </SelectItem>
                <SelectItem value="google">
                  <div className="flex items-center">
                    <span className="font-medium">Google</span>
                    <span className="ml-2 text-muted-foreground text-sm">(Gemini models)</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Select 
              value={config.model} 
              onValueChange={(model) => setConfig({ ...config, model })}
            >
              <SelectTrigger id="model" className="h-auto min-h-[40px]">
                <SelectValue placeholder="Select a model">
                  {config.model && (() => {
                    const selectedModel = currentSlideModels.find(m => m.id === config.model);
                    const pricing = getModelPricing(config.model);
                    return selectedModel ? (
                      <div className="flex items-center justify-between w-full py-1">
                        <div className="flex flex-col items-start">
                          <span className="font-medium text-sm">{selectedModel.name}</span>
                          <span className="text-xs text-muted-foreground">{selectedModel.description}</span>
                        </div>
                        {pricing && (
                          <div className="flex items-center text-xs text-green-600 ml-2 shrink-0">
                            <DollarSign className="h-3 w-3 mr-1" />
                            <span className="font-mono">{formatCost(pricing.inputPricePer1M)}/{formatCost(pricing.outputPricePer1M)}</span>
                          </div>
                        )}
                      </div>
                    ) : config.model;
                  })()}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-w-[500px]">
                {currentSlideModels.map((model) => {
                  const pricing = getModelPricing(model.id);
                  return (
                    <SelectItem key={model.id} value={model.id} className="py-3">
                      <div className="w-full space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-sm">{model.name}</div>
                          {pricing && (
                            <div className="flex items-center text-xs text-green-600 ml-3 shrink-0">
                              <DollarSign className="h-3 w-3 mr-1" />
                              <span className="font-mono">{formatCost(pricing.inputPricePer1M)}/{formatCost(pricing.outputPricePer1M)}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">{model.description}</div>
                        {pricing && (
                          <div className="text-xs text-muted-foreground/80">
                            Context: {pricing.maxContext} • Input/Output per 1M tokens
                          </div>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>

            {/* Model Info Panel - Shows details for selected model */}
            {config.model && (() => {
              const selectedModel = currentSlideModels.find(m => m.id === config.model);
              const pricing = getModelPricing(config.model);
              return selectedModel ? (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-medium text-sm text-blue-900 dark:text-blue-100">{selectedModel.name}</h4>
                      <p className="text-xs text-blue-700 dark:text-blue-300">{selectedModel.description}</p>
                      {pricing && (
                        <div className="flex items-center space-x-4 text-xs text-blue-600 dark:text-blue-400">
                          <span>Context: {pricing.maxContext}</span>
                          <span>•</span>
                          <span>Input/Output per 1M tokens</span>
                        </div>
                      )}
                    </div>
                    {pricing && (
                      <div className="bg-white dark:bg-blue-900/30 rounded-md px-2 py-1 shrink-0">
                        <div className="flex items-center text-xs font-medium text-green-600 dark:text-green-400">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {formatCost(pricing.inputPricePer1M)}/{formatCost(pricing.outputPricePer1M)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : null;
            })()}
          </div>

          {/* Advanced Settings (Optional) */}
          <details className="space-y-4">
            <summary className="cursor-pointer text-sm font-medium">Advanced Settings</summary>
            
            {/* Temperature Slider */}
            <div className="space-y-2 mt-4">
              <div className="flex justify-between">
                <Label htmlFor="temperature">Temperature</Label>
                <span className="text-sm text-muted-foreground">{config.temperature}</span>
              </div>
              <Slider
                id="temperature"
                value={[config.temperature]}
                onValueChange={([temperature]) => setConfig({ ...config, temperature })}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
              />
              <p className="text-sm text-muted-foreground">
                Higher values make output more creative, lower values more focused
              </p>
            </div>

            {/* Max Tokens */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="maxTokens">Max Tokens</Label>
                <span className="text-sm text-muted-foreground">{config.maxTokens}</span>
              </div>
              <Slider
                id="maxTokens"
                value={[config.maxTokens]}
                onValueChange={([maxTokens]) => setConfig({ ...config, maxTokens })}
                min={1000}
                max={8000}
                step={500}
                className="w-full"
              />
              <p className="text-sm text-muted-foreground">
                Maximum length of generated slide content
              </p>
            </div>
          </details>

          {/* Current Configuration Display */}
          <div className="bg-muted rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm">Current Configuration</h4>
            <div className="text-sm space-y-1">
              <div>Provider: <span className="font-mono">{config.provider}</span></div>
              <div>Model: <span className="font-mono">{config.model}</span></div>
              <div>Temperature: <span className="font-mono">{config.temperature}</span></div>
              <div>Max Tokens: <span className="font-mono">{config.maxTokens}</span></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PPTX Conversion Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>PPTX Conversion AI Configuration</CardTitle>
          <CardDescription>
            Configure the AI model used for converting slides to PowerPoint (99% accuracy mode)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Provider Selection */}
          <div className="space-y-2">
            <Label htmlFor="pptx-provider">AI Provider</Label>
            <Select 
              value={pptxConfig.provider} 
              onValueChange={(provider) => {
                const models = pptxAgentModels[provider] || [];
                setPptxConfig({
                  ...pptxConfig,
                  provider,
                  model: models[0]?.id || ''
                });
              }}
            >
              <SelectTrigger id="pptx-provider">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">
                  <div className="flex items-center">
                    <span className="font-medium">OpenAI</span>
                    <span className="ml-2 text-muted-foreground text-sm">(GPT-4 models)</span>
                  </div>
                </SelectItem>
                <SelectItem value="anthropic">
                  <div className="flex items-center">
                    <span className="font-medium">Anthropic</span>
                    <span className="ml-2 text-muted-foreground text-sm">(Claude models)</span>
                  </div>
                </SelectItem>
                <SelectItem value="google">
                  <div className="flex items-center">
                    <span className="font-medium">Google</span>
                    <span className="ml-2 text-muted-foreground text-sm">(Gemini models)</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="pptx-model">Model</Label>
            <Select 
              value={pptxConfig.model} 
              onValueChange={(model) => setPptxConfig({ ...pptxConfig, model })}
            >
              <SelectTrigger id="pptx-model" className="h-auto min-h-[40px]">
                <SelectValue placeholder="Select a model">
                  {pptxConfig.model && (() => {
                    const selectedModel = currentPptxModels.find(m => m.id === pptxConfig.model);
                    const pricing = getModelPricing(pptxConfig.model);
                    return selectedModel ? (
                      <div className="flex items-center justify-between w-full py-1">
                        <div className="flex flex-col items-start">
                          <span className="font-medium text-sm">{selectedModel.name}</span>
                          <span className="text-xs text-muted-foreground">{selectedModel.description}</span>
                        </div>
                        {pricing && (
                          <div className="flex items-center text-xs text-green-600 ml-2 shrink-0">
                            <DollarSign className="h-3 w-3 mr-1" />
                            <span className="font-mono">{formatCost(pricing.inputPricePer1M)}/{formatCost(pricing.outputPricePer1M)}</span>
                          </div>
                        )}
                      </div>
                    ) : pptxConfig.model;
                  })()}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-w-[500px]">
                {currentPptxModels.map((model) => {
                  const pricing = getModelPricing(model.id);
                  return (
                    <SelectItem key={model.id} value={model.id} className="py-3">
                      <div className="w-full space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-sm">{model.name}</div>
                          {pricing && (
                            <div className="flex items-center text-xs text-green-600 ml-3 shrink-0">
                              <DollarSign className="h-3 w-3 mr-1" />
                              <span className="font-mono">{formatCost(pricing.inputPricePer1M)}/{formatCost(pricing.outputPricePer1M)}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">{model.description}</div>
                        {pricing && (
                          <div className="text-xs text-muted-foreground/80">
                            Context: {pricing.maxContext} • Input/Output per 1M tokens
                          </div>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>

            {/* PPTX Model Info Panel - Shows details for selected model */}
            {pptxConfig.model && (() => {
              const selectedModel = currentPptxModels.find(m => m.id === pptxConfig.model);
              const pricing = getModelPricing(pptxConfig.model);
              return selectedModel ? (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-medium text-sm text-purple-900 dark:text-purple-100">{selectedModel.name}</h4>
                      <p className="text-xs text-purple-700 dark:text-purple-300">{selectedModel.description}</p>
                      {pricing && (
                        <div className="flex items-center space-x-4 text-xs text-purple-600 dark:text-purple-400">
                          <span>Context: {pricing.maxContext}</span>
                          <span>•</span>
                          <span>Input/Output per 1M tokens</span>
                        </div>
                      )}
                    </div>
                    {pricing && (
                      <div className="bg-white dark:bg-purple-900/30 rounded-md px-2 py-1 shrink-0">
                        <div className="flex items-center text-xs font-medium text-green-600 dark:text-green-400">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {formatCost(pricing.inputPricePer1M)}/{formatCost(pricing.outputPricePer1M)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : null;
            })()}
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm text-blue-900 dark:text-blue-100">About PPTX Conversion</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              This AI model generates custom PptxGenJS code for each slide, achieving 99% visual accuracy 
              with gradient backgrounds, shadows, and rounded corners. Each slide is processed individually 
              to avoid context limits.
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
              Recommended: gpt-4.1-mini for fast, efficient conversion
            </p>
          </div>

          {/* Current PPTX Configuration Display */}
          <div className="bg-muted rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm">Current PPTX Configuration</h4>
            <div className="text-sm space-y-1">
              <div>Provider: <span className="font-mono">{pptxConfig.provider}</span></div>
              <div>Model: <span className="font-mono">{pptxConfig.model}</span></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button 
        onClick={saveConfig} 
        disabled={saving}
        className="w-full"
        size="lg"
      >
        {saving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving All Settings...
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save All Settings
          </>
        )}
      </Button>
      </div>
    </div>
  );
}