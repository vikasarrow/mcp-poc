"use client";

import { useState, useEffect } from 'react';

// Define the settings interface
interface ToolDisplaySettings {
  combineConsecutiveTools: boolean;
}

// Default settings
const defaultSettings: ToolDisplaySettings = {
  combineConsecutiveTools: true, // Default to combining tools (current behavior)
};

// Hook to manage tool display settings
export function useToolDisplaySettings() {
  // Initialize state with default settings
  const [settings, setSettings] = useState<ToolDisplaySettings>(defaultSettings);
  
  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem('toolDisplaySettings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error('Failed to load tool display settings:', error);
    }
  }, []);
  
  // Function to update settings
  const updateSettings = (newSettings: Partial<ToolDisplaySettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    
    // Save to localStorage
    try {
      localStorage.setItem('toolDisplaySettings', JSON.stringify(updatedSettings));
    } catch (error) {
      console.error('Failed to save tool display settings:', error);
    }
  };
  
  // Toggle the combineConsecutiveTools setting
  const toggleCombineTools = () => {
    updateSettings({ 
      combineConsecutiveTools: !settings.combineConsecutiveTools 
    });
  };
  
  return {
    settings,
    updateSettings,
    toggleCombineTools,
  };
}
