// Simple lazy loading utility for components
export const createLazyComponent = (importFunc: () => Promise<any>) => {
  return importFunc;
};

// Preload function for critical components
export const preloadComponent = (importFunc: () => Promise<any>) => {
  importFunc();
};

// Preload all critical components
export const preloadCriticalComponents = () => {
  preloadComponent(() => import('../components/ReportForm'));
  preloadComponent(() => import('../components/VehicleLogForm'));
  preloadComponent(() => import('../components/JobCompletionForm'));
};