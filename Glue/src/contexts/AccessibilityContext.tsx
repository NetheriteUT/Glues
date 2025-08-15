
import React, { createContext, useContext, useState, useEffect } from 'react';

interface AccessibilitySettings {
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  highContrast: boolean;
  reducedMotion: boolean;
  screenReaderMode: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSettings: (newSettings: Partial<AccessibilitySettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: AccessibilitySettings = {
  fontSize: 'medium',
  highContrast: false,
  reducedMotion: false,
  screenReaderMode: false
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('accessibility-settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
    
    const root = document.documentElement;
    
    root.className = root.className.replace(/font-size-\w+/g, '');
    root.classList.add(`font-size-${settings.fontSize}`);
    
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    if (settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }

    if (settings.screenReaderMode) {
      root.classList.add('screen-reader-mode');
    } else {
      root.classList.remove('screen-reader-mode');
    }

    const style = document.createElement('style');
    style.id = 'accessibility-styles';
    
    const existingStyle = document.getElementById('accessibility-styles');
    if (existingStyle) {
      existingStyle.remove();
    }

    style.innerHTML = `
      .font-size-small { font-size: 14px !important; }
      .font-size-medium { font-size: 16px !important; }
      .font-size-large { font-size: 18px !important; }
      .font-size-extra-large { font-size: 22px !important; }
      
      .font-size-small * { font-size: inherit !important; }
      .font-size-medium * { font-size: inherit !important; }
      .font-size-large * { font-size: inherit !important; }
      .font-size-extra-large * { font-size: inherit !important; }
      
      .high-contrast {
        filter: contrast(150%) brightness(110%) !important;
      }
      
      .high-contrast * {
        border-color: #ffffff !important;
        text-shadow: 1px 1px 2px rgba(0,0,0,0.8) !important;
      }
      
      .reduced-motion * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
      
      .screen-reader-mode .sr-only {
        position: static !important;
        width: auto !important;
        height: auto !important;
        padding: 0.25rem !important;
        margin: 0.125rem !important;
        overflow: visible !important;
        clip: auto !important;
        white-space: normal !important;
        background: #1e293b !important;
        color: #f8fafc !important;
        border: 1px solid #475569 !important;
        border-radius: 0.25rem !important;
      }
      
      .screen-reader-mode button:focus,
      .screen-reader-mode a:focus,
      .screen-reader-mode input:focus,
      .screen-reader-mode select:focus,
      .screen-reader-mode textarea:focus {
        outline: 3px solid #06b6d4 !important;
        outline-offset: 2px !important;
      }
    `;
    
    document.head.appendChild(style);
  }, [settings]);

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <AccessibilityContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};
