import { useState, useEffect, useCallback } from 'react';
import { indexedDBService, db } from '../utils/indexedDB';
import { useApiService } from './useApiService';
import { Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, KabloMaterialReport, Announcement } from '../types';

export const useOfflineSync = (baseUrl: string) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isInitialized, setIsInitialized] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'error'>('idle');
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const apiService = useApiService(baseUrl);

  // Initialize IndexedDB
  useEffect(() => {
    const initDB = async () => {
      try {
        await indexedDBService.init();
        setIsInitialized(true);
      } catch (error) {
        console.error('Failed to initialize IndexedDB:', error);
      }
    };

    initDB();
  }, []);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Auto-sync when coming back online
  useEffect(() => {
    if (isOnline && isInitialized) {
      syncAllData();
    }
  }, [isOnline, isInitialized]);

  const syncReports = useCallback(async () => {
    try {
      const pendingReports = await db.reports.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendReport(report);
        if (result.success) {
          await db.reports.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync reports:', error);
      throw error;
    }
  }, [apiService]);

  const syncImprovementReports = useCallback(async () => {
    try {
      const pendingReports = await db.improvementReports.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendImprovementReport(report);
        if (result.success) {
          await db.improvementReports.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync improvement reports:', error);
      throw error;
    }
  }, [apiService]);

  const syncModemReports = useCallback(async () => {
    try {
      const pendingReports = await db.modemReports.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendModemReport(report);
        if (result.success) {
          await db.modemReports.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync modem reports:', error);
      throw error;
    }
  }, [apiService]);

  const syncDamageReports = useCallback(async () => {
    try {
      const pendingReports = await db.damageReports.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendDamageReport(report);
        if (result.success) {
          await db.damageReports.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync damage reports:', error);
      throw error;
    }
  }, [apiService]);

  const syncJobCompletions = useCallback(async () => {
    try {
      const pendingReports = await db.jobCompletions.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendJobCompletion(report);
        if (result.success) {
          await db.jobCompletions.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync job completions:', error);
      throw error;
    }
  }, [apiService]);

  const syncVehicleLogs = useCallback(async () => {
    try {
      const pendingLogs = await db.vehicleLogs.getPending();
      
      for (const log of pendingLogs) {
        const result = await apiService.sendVehicleLog(log);
        if (result.success) {
          await db.vehicleLogs.update({ ...log, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync vehicle logs:', error);
      throw error;
    }
  }, [apiService]);

  const syncPortChanges = useCallback(async () => {
    try {
      const pendingReports = await db.portChanges.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendPortChange(report);
        if (result.success) {
          await db.portChanges.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync port changes:', error);
      throw error;
    }
  }, [apiService]);

  const syncInventoryLogs = useCallback(async () => {
    try {
      const pendingLogs = await db.inventoryLogs.getPending();
      
      for (const log of pendingLogs) {
        const result = await apiService.sendInventoryLog(log);
        if (result.success) {
          await db.inventoryLogs.update({ ...log, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync inventory logs:', error);
      throw error;
    }
  }, [apiService]);

  const syncKabloMaterialReports = useCallback(async () => {
    try {
      const pendingReports = await db.kabloMaterialReports.getPending();
      
      for (const report of pendingReports) {
        const result = await apiService.sendKabloMaterialReport(report);
        if (result.success) {
          await db.kabloMaterialReports.update({ ...report, status: 'sent' });
        }
      }
    } catch (error) {
      console.error('Failed to sync kablo material reports:', error);
      throw error;
    }
  }, [apiService]);

  const syncAnnouncements = useCallback(async () => {
    try {
      const result = await apiService.getAnnouncements();
      if (result.success && result.data) {
        // Clear existing announcements and add new ones
        await db.announcements.clear();
        for (const announcement of result.data) {
          await db.announcements.add(announcement);
        }
      }
    } catch (error) {
      console.error('Failed to sync announcements:', error);
      throw error;
    }
  }, [apiService]);

  const syncAllData = useCallback(async () => {
    if (!isOnline || !isInitialized) return;

    setSyncStatus('syncing');
    try {
      await Promise.all([
        syncReports(),
        syncImprovementReports(),
        syncModemReports(),
        syncDamageReports(),
        syncJobCompletions(),
        syncVehicleLogs(),
        syncPortChanges(),
        syncInventoryLogs(),
        syncKabloMaterialReports(),
        syncAnnouncements()
      ]);
      
      setLastSyncTime(new Date());
      setSyncStatus('idle');
    } catch (error) {
      console.error('Sync failed:', error);
      setSyncStatus('error');
    }
  }, [
    isOnline,
    isInitialized,
    syncReports,
    syncImprovementReports,
    syncModemReports,
    syncDamageReports,
    syncJobCompletions,
    syncVehicleLogs,
    syncPortChanges,
    syncInventoryLogs,
    syncKabloMaterialReports,
    syncAnnouncements
  ]);

  const saveReportOffline = useCallback(async (report: Report) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.reports.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendReport(report);
      if (result.success) {
        await db.reports.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveImprovementReportOffline = useCallback(async (report: ImprovementReport) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.improvementReports.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendImprovementReport(report);
      if (result.success) {
        await db.improvementReports.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveModemReportOffline = useCallback(async (report: ModemSetupReport) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.modemReports.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendModemReport(report);
      if (result.success) {
        await db.modemReports.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveDamageReportOffline = useCallback(async (report: DamageReport) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.damageReports.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendDamageReport(report);
      if (result.success) {
        await db.damageReports.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveJobCompletionOffline = useCallback(async (report: JobCompletionReport) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.jobCompletions.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendJobCompletion(report);
      if (result.success) {
        await db.jobCompletions.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveVehicleLogOffline = useCallback(async (log: VehicleLog) => {
    const logWithStatus = { ...log, status: 'pending' as const };
    await db.vehicleLogs.add(logWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendVehicleLog(log);
      if (result.success) {
        await db.vehicleLogs.update({ ...logWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const savePortChangeOffline = useCallback(async (report: PortChangeReport) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.portChanges.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendPortChange(report);
      if (result.success) {
        await db.portChanges.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveInventoryLogOffline = useCallback(async (log: InventoryLog) => {
    const logWithStatus = { ...log, status: 'pending' as const };
    await db.inventoryLogs.add(logWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendInventoryLog(log);
      if (result.success) {
        await db.inventoryLogs.update({ ...logWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const saveKabloMaterialReportOffline = useCallback(async (report: KabloMaterialReport) => {
    const reportWithStatus = { ...report, status: 'pending' as const };
    await db.kabloMaterialReports.add(reportWithStatus);
    
    if (isOnline) {
      const result = await apiService.sendKabloMaterialReport(report);
      if (result.success) {
        await db.kabloMaterialReports.update({ ...reportWithStatus, status: 'sent' });
      }
    }
  }, [isOnline, apiService]);

  const getOfflineData = useCallback(async () => {
    if (!isInitialized) return null;

    return {
      reports: await db.reports.getAll(),
      improvementReports: await db.improvementReports.getAll(),
      modemReports: await db.modemReports.getAll(),
      damageReports: await db.damageReports.getAll(),
      jobCompletions: await db.jobCompletions.getAll(),
      vehicleLogs: await db.vehicleLogs.getAll(),
      portChanges: await db.portChanges.getAll(),
      inventoryLogs: await db.inventoryLogs.getAll(),
      kabloMaterialReports: await db.kabloMaterialReports.getAll(),
      announcements: await db.announcements.getAll()
    };
  }, [isInitialized]);

  return {
    isOnline,
    isInitialized,
    syncStatus,
    lastSyncTime,
    syncAllData,
    saveReportOffline,
    saveImprovementReportOffline,
    saveModemReportOffline,
    saveDamageReportOffline,
    saveJobCompletionOffline,
    saveVehicleLogOffline,
    savePortChangeOffline,
    saveInventoryLogOffline,
    saveKabloMaterialReportOffline,
    getOfflineData
  };
};