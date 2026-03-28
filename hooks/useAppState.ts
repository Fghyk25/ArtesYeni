import { useState, useEffect, useCallback } from 'react';
import { AppState, Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, KabloMaterialReport } from '../types';

const STORAGE_KEY = 'atssaha_state_v15';

const defaultState: AppState = {
  isLoggedIn: false,
  isAdmin: false,
  ekipKodu: '',
  reports: [],
  improvementReports: [],
  modemReports: [],
  damageReports: [],
  jobCompletions: [],
  vehicleLogs: [],
  portChanges: [],
  inventoryLogs: [],
  kabloMaterialReports: [],
  announcements: [],
  sheetUrl: 'https://script.google.com/macros/s/AKfycbw9izJZXcHymohpVKzo2Y3RtOStVa7Fq1qqRrIwHo8HOBOYyauim8Qxxt5qtSXMsE3D/exec',
  pocketBaseUrl: 'http://127.0.0.1:8090',
  usePocketBase: false
};

export const useAppState = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultState;

    try {
      const parsed = JSON.parse(saved);
      // Merge saved state with default state to ensure all new fields exist
      return { ...defaultState, ...parsed };
    } catch (e) {
      console.error("State parsing error:", e);
      return defaultState;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleLogin = useCallback((pin: string, isAdmin: boolean) => {
    setState(prev => ({
      ...prev,
      isLoggedIn: true,
      isAdmin: isAdmin,
      ekipKodu: pin
    }));
  }, []);

  const handleLogout = useCallback(() => {
    setState(prev => ({
      ...prev,
      isLoggedIn: false,
      isAdmin: false,
      ekipKodu: ''
    }));
  }, []);

  const addReport = useCallback((newReport: Report) => {
    setState(prev => ({ ...prev, reports: [newReport, ...prev.reports] }));
  }, []);

  const addImprovementReport = useCallback((newReport: ImprovementReport) => {
    setState(prev => ({ ...prev, improvementReports: [newReport, ...prev.improvementReports] }));
  }, []);

  const addModemReport = useCallback((newReport: ModemSetupReport) => {
    setState(prev => ({ ...prev, modemReports: [newReport, ...prev.modemReports] }));
  }, []);

  const addDamageReport = useCallback((newReport: DamageReport) => {
    setState(prev => ({ ...prev, damageReports: [newReport, ...prev.damageReports] }));
  }, []);

  const addJobCompletion = useCallback((newReport: JobCompletionReport) => {
    setState(prev => ({ ...prev, jobCompletions: [newReport, ...prev.jobCompletions] }));
  }, []);

  const addVehicleLog = useCallback((newLog: VehicleLog) => {
    setState(prev => ({ ...prev, vehicleLogs: [newLog, ...prev.vehicleLogs] }));
  }, []);

  const addPortChange = useCallback((newReport: PortChangeReport) => {
    setState(prev => ({ ...prev, portChanges: [newReport, ...prev.portChanges] }));
  }, []);

  const addInventoryLog = useCallback((newLog: InventoryLog) => {
    setState(prev => ({ ...prev, inventoryLogs: [newLog, ...prev.inventoryLogs] }));
  }, []);

  const addKabloMaterialReport = useCallback((newReport: KabloMaterialReport) => {
    setState(prev => ({ ...prev, kabloMaterialReports: [newReport, ...prev.kabloMaterialReports] }));
  }, []);

  const updateSheetUrl = useCallback((url: string) => {
    setState(prev => ({ ...prev, sheetUrl: url }));
  }, []);

  const toggleDatabase = useCallback(() => {
    setState(prev => ({ ...prev, usePocketBase: !prev.usePocketBase }));
  }, []);

  const updatePocketBaseUrl = useCallback((url: string) => {
    setState(prev => ({ ...prev, pocketBaseUrl: url }));
  }, []);

  return {
    state,
    handleLogin,
    handleLogout,
    addReport,
    addImprovementReport,
    addModemReport,
    addDamageReport,
    addJobCompletion,
    addVehicleLog,
    addPortChange,
    addInventoryLog,
    addKabloMaterialReport,
    updateSheetUrl,
    toggleDatabase,
    updatePocketBaseUrl
  };
};