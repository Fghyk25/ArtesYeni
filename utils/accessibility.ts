// Accessibility utilities for ARIA labels and keyboard navigation

export const ariaLabels = {
  // Navigation
  menu: 'Ana menü',
  menuToggle: 'Menüyü aç/kapat',
  logout: 'Çıkış yap',
  
  // Forms
  form: {
    required: 'Bu alan zorunludur',
    invalid: 'Bu alan geçersiz',
    saving: 'Kaydediliyor...',
    saved: 'Kaydedildi',
    error: 'Hata oluştu'
  },
  
  // Common actions
  actions: {
    save: 'Kaydet',
    cancel: 'İptal',
    edit: 'Düzenle',
    delete: 'Sil',
    close: 'Kapat',
    refresh: 'Yenile',
    submit: 'Gönder',
    back: 'Geri',
    next: 'İleri',
    previous: 'Önceki'
  },
  
  // Status
  status: {
    loading: 'Yükleniyor',
    error: 'Hata',
    success: 'Başarılı',
    offline: 'Çevrimdışı',
    online: 'Çevrimiçi',
    pending: 'Bekliyor',
    sent: 'Gönderildi'
  },
  
  // Report types
  reports: {
    problem: 'Sorunlu iş raporu',
    improvement: 'İyileştirme raporu',
    modem: 'Modem kurulum raporu',
    damage: 'Hasar kaydı',
    job: 'İş bitirme raporu',
    vehicle: 'Araç günlüğü',
    port: 'Port değişim raporu',
    inventory: 'Envanter kaydı',
    kablo: 'Kablo malzeme raporu'
  }
};

export const getAriaLabel = (key: string, fallback?: string) => {
  const keys = key.split('.');
  let value: any = ariaLabels;
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) return fallback || key;
  }
  
  return typeof value === 'string' ? value : fallback || key;
};

// Keyboard navigation utilities
export const keyboardHandlers = {
  // Handle Enter key for form submission
  handleEnter: (callback: () => void) => (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      callback();
    }
  },
  
  // Handle Escape key for closing modals/forms
  handleEscape: (callback: () => void) => (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      callback();
    }
  },
  
  // Handle arrow keys for navigation
  handleArrowKeys: (
    onUp: () => void,
    onDown: () => void,
    onLeft?: () => void,
    onRight?: () => void
  ) => (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        onUp();
        break;
      case 'ArrowDown':
        e.preventDefault();
        onDown();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        onLeft?.();
        break;
      case 'ArrowRight':
        e.preventDefault();
        onRight?.();
        break;
    }
  },
  
  // Handle Tab navigation for custom components
  handleTab: (e: KeyboardEvent, focusableElements: HTMLElement[], currentIndex: number) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      
      const nextIndex = e.shiftKey 
        ? (currentIndex - 1 + focusableElements.length) % focusableElements.length
        : (currentIndex + 1) % focusableElements.length;
      
      focusableElements[nextIndex]?.focus();
      return nextIndex;
    }
    return currentIndex;
  }
};

// Focus management utilities
export const focusManagement = {
  // Trap focus within a container
  trapFocus: (container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };
    
    container.addEventListener('keydown', handleKeyDown);
    firstElement?.focus();
    
    return () => {
      container.removeEventListener('keydown', handleKeyDown);
    };
  },
  
  // Restore focus to previous element
  restoreFocus: (previousElement: HTMLElement | null) => {
    previousElement?.focus();
  },
  
  // Set focus to first error in form
  focusFirstError: (formElement: HTMLElement) => {
    const errorElements = formElement.querySelectorAll('[aria-invalid="true"]') as NodeListOf<HTMLElement>;
    if (errorElements.length > 0) {
      errorElements[0].focus();
    }
  }
};

// Screen reader announcements
export const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

// Color contrast utilities
export const colorContrast = {
  // Check if color combination meets WCAG standards
  checkContrast: (foreground: string, background: string): boolean => {
    // Simple contrast check - in real implementation, use proper contrast calculation
    const getLuminance = (color: string): number => {
      // Convert hex to RGB
      const hex = color.replace('#', '');
      const r = parseInt(hex.substr(0, 2), 16);
      const g = parseInt(hex.substr(2, 2), 16);
      const b = parseInt(hex.substr(4, 2), 16);
      
      // Calculate relative luminance
      const [rs, gs, bs] = [r, g, b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };
    
    const l1 = getLuminance(foreground);
    const l2 = getLuminance(background);
    const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    
    return contrast >= 4.5; // WCAG AA standard
  },
  
  // Get appropriate text color for background
  getTextColor: (backgroundColor: string): string => {
    // Simple check - in real implementation, use proper contrast calculation
    const hex = backgroundColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    
    // Calculate brightness
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    
    return brightness > 128 ? '#000000' : '#ffffff';
  }
};