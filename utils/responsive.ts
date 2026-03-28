// Responsive design utilities

export const breakpoints = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

export const mediaQueries = {
  xs: `@media (min-width: ${breakpoints.xs})`,
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
  '2xl': `@media (min-width: ${breakpoints['2xl']})`,
  
  // Max-width queries
  maxXs: `@media (max-width: ${breakpoints.sm})`,
  maxSm: `@media (max-width: ${breakpoints.md})`,
  maxMd: `@media (max-width: ${breakpoints.lg})`,
  maxLg: `@media (max-width: ${breakpoints.xl})`,
  maxXl: `@media (max-width: ${breakpoints['2xl']})`,
  
  // Range queries
  smOnly: `@media (min-width: ${breakpoints.sm}) and (max-width: ${breakpoints.md})`,
  mdOnly: `@media (min-width: ${breakpoints.md}) and (max-width: ${breakpoints.lg})`,
  lgOnly: `@media (min-width: ${breakpoints.lg}) and (max-width: ${breakpoints.xl})`,
  xlOnly: `@media (min-width: ${breakpoints.xl}) and (max-width: ${breakpoints['2xl']})`
};

// Note: useResponsive hook is moved to hooks/useResponsive.ts

// Responsive grid utilities
export const gridUtils = {
  // Get grid columns based on screen size
  getGridCols: (mobile: number, tablet?: number, desktop?: number, largeDesktop?: number) => {
    return {
      gridTemplateColumns: `repeat(${mobile}, 1fr)`,
      [mediaQueries.md]: tablet && { gridTemplateColumns: `repeat(${tablet}, 1fr)` },
      [mediaQueries.lg]: desktop && { gridTemplateColumns: `repeat(${desktop}, 1fr)` },
      [mediaQueries.xl]: largeDesktop && { gridTemplateColumns: `repeat(${largeDesktop}, 1fr)` }
    };
  },

  // Get responsive spacing
  getSpacing: (mobile: string, tablet?: string, desktop?: string, largeDesktop?: string) => {
    return {
      padding: mobile,
      [mediaQueries.md]: tablet && { padding: tablet },
      [mediaQueries.lg]: desktop && { padding: desktop },
      [mediaQueries.xl]: largeDesktop && { padding: largeDesktop }
    };
  },

  // Get responsive font size
  getFontSize: (mobile: string, tablet?: string, desktop?: string, largeDesktop?: string) => {
    return {
      fontSize: mobile,
      [mediaQueries.md]: tablet && { fontSize: tablet },
      [mediaQueries.lg]: desktop && { fontSize: desktop },
      [mediaQueries.xl]: largeDesktop && { fontSize: largeDesktop }
    };
  }
};

// Touch device detection
export const isTouchDevice = () => {
  if (typeof window === 'undefined') return false;
  
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    // @ts-ignore
    navigator.msMaxTouchPoints > 0
  );
};

// Note: useOrientation hook is moved to hooks/useResponsive.ts

// Safe area insets for mobile devices
export const getSafeAreaInsets = () => {
  if (typeof window === 'undefined') return { top: 0, right: 0, bottom: 0, left: 0 };

  const style = getComputedStyle(document.documentElement);
  
  return {
    top: parseInt(style.getPropertyValue('safe-area-inset-top') || '0'),
    right: parseInt(style.getPropertyValue('safe-area-inset-right') || '0'),
    bottom: parseInt(style.getPropertyValue('safe-area-inset-bottom') || '0'),
    left: parseInt(style.getPropertyValue('safe-area-inset-left') || '0')
  };
};

// Responsive container styles
export const containerStyles = {
  base: {
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto',
    padding: '0 1rem'
  },
  sm: {
    [mediaQueries.sm]: {
      padding: '0 1.5rem'
    }
  },
  md: {
    [mediaQueries.md]: {
      padding: '0 2rem'
    }
  },
  lg: {
    [mediaQueries.lg]: {
      padding: '0 2.5rem'
    }
  },
  xl: {
    [mediaQueries.xl]: {
      padding: '0 3rem'
    }
  },
  '2xl': {
    [mediaQueries['2xl']]: {
      padding: '0 4rem'
    }
  }
};

// Responsive text styles
export const textStyles = {
  heading: {
    fontSize: '1.5rem',
    lineHeight: '2rem',
    [mediaQueries.sm]: {
      fontSize: '1.875rem',
      lineHeight: '2.25rem'
    },
    [mediaQueries.lg]: {
      fontSize: '2.25rem',
      lineHeight: '2.5rem'
    }
  },
  subheading: {
    fontSize: '1.125rem',
    lineHeight: '1.75rem',
    [mediaQueries.sm]: {
      fontSize: '1.25rem',
      lineHeight: '1.75rem'
    },
    [mediaQueries.lg]: {
      fontSize: '1.5rem',
      lineHeight: '2rem'
    }
  },
  body: {
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    [mediaQueries.sm]: {
      fontSize: '1rem',
      lineHeight: '1.5rem'
    }
  },
  small: {
    fontSize: '0.75rem',
    lineHeight: '1rem',
    [mediaQueries.sm]: {
      fontSize: '0.875rem',
      lineHeight: '1.25rem'
    }
  }
};