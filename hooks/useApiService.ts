import { useState, useCallback } from 'react';
import { createApiService, ApiResponse } from '../services/apiService';
import { createPocketBaseService } from '../services/pocketBaseService';
import { Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, KabloMaterialReport, Announcement } from '../types';

export const useApiService = (baseUrl: string, usePocketBase: boolean = false) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Choose service based on flag
  const apiService = usePocketBase ? createPocketBaseService(baseUrl) : createApiService(baseUrl);

  const executeApiCall = useCallback(async <T>(
    apiCall: () => Promise<ApiResponse<T> | T>
  ): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiCall();
      
      // Handle different response formats
      if (result && typeof result === 'object' && 'success' in result) {
        // Google Sheets API format
        if (!result.success && result.error) {
          setError(result.error);
        }
        return result as ApiResponse<T>;
      } else {
        // PocketBase format - direct response
        return { success: true, data: result as T };
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const sendReport = useCallback((report: Report) => {
    return executeApiCall(() => apiService.sendReport(report));
  }, [executeApiCall, apiService]);

  const sendImprovementReport = useCallback((report: ImprovementReport) => {
    return executeApiCall(() => apiService.sendImprovementReport(report));
  }, [executeApiCall, apiService]);

  const sendModemReport = useCallback((report: ModemSetupReport) => {
    return executeApiCall(() => apiService.sendModemReport(report));
  }, [executeApiCall, apiService]);

  const sendDamageReport = useCallback((report: DamageReport) => {
    return executeApiCall(() => apiService.sendDamageReport(report));
  }, [executeApiCall, apiService]);

  const sendJobCompletion = useCallback((report: JobCompletionReport) => {
    return executeApiCall(() => apiService.sendJobCompletion(report));
  }, [executeApiCall, apiService]);

  const sendVehicleLog = useCallback((log: VehicleLog) => {
    return executeApiCall(() => apiService.sendVehicleLog(log));
  }, [executeApiCall, apiService]);

  const sendPortChange = useCallback((report: PortChangeReport) => {
    return executeApiCall(() => apiService.sendPortChange(report));
  }, [executeApiCall, apiService]);

  const sendInventoryLog = useCallback((log: InventoryLog) => {
    return executeApiCall(() => apiService.sendInventoryLog(log));
  }, [executeApiCall, apiService]);

  const sendKabloMaterialReport = useCallback((report: KabloMaterialReport) => {
    return executeApiCall(() => apiService.sendKabloMaterialReport(report));
  }, [executeApiCall, apiService]);

  const getAnnouncements = useCallback(() => {
    return executeApiCall(() => apiService.getAnnouncements());
  }, [executeApiCall, apiService]);

  const testConnection = useCallback(() => {
    return executeApiCall(() => apiService.testConnection());
  }, [executeApiCall, apiService]);

  // PocketBase specific methods
  const login = useCallback((pin: string, isAdmin: boolean = false) => {
    if (!usePocketBase) {
      return Promise.reject(new Error('Login method only available with PocketBase'));
    }
    return executeApiCall(() => (apiService as any).login(pin, isAdmin));
  }, [executeApiCall, apiService, usePocketBase]);

  const logout = useCallback(() => {
    if (!usePocketBase) {
      return Promise.reject(new Error('Logout method only available with PocketBase'));
    }
    return executeApiCall(() => (apiService as any).logout());
  }, [executeApiCall, apiService, usePocketBase]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    loading,
    error,
    sendReport,
    sendImprovementReport,
    sendModemReport,
    sendDamageReport,
    sendJobCompletion,
    sendVehicleLog,
    sendPortChange,
    sendInventoryLog,
    sendKabloMaterialReport,
    getAnnouncements,
    testConnection,
    login,
    logout,
    clearError
  };
};