import React from 'react';
import { PINEntry } from './components/PINEntry';
import { Dashboard } from './components/Dashboard';
import { ManagerDashboard } from './components/ManagerDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useAppState } from './hooks/useAppState';
import { HardHat, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const {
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
  } = useAppState();

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50">
      <header className={`p-4 shadow-md sticky top-0 z-50 text-white ${state.isAdmin ? 'bg-indigo-900' : 'bg-slate-900'}`}>
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`${state.isAdmin ? 'bg-indigo-500' : 'bg-orange-500'} p-2 rounded-lg`}>
              {state.isAdmin ? <ShieldCheck size={24} /> : <HardHat size={24} />}
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight uppercase">ATS SAHA</h1>
              {state.isAdmin && <span className="text-[10px] font-black tracking-widest text-indigo-300">ADMIN CONTROL PANEL - {state.ekipKodu}</span>}
            </div>
          </div>
          {state.isLoggedIn && (
            <div className="flex items-center gap-4">
              <button 
                onClick={handleLogout}
                className="text-sm bg-black/20 hover:bg-black/40 px-3 py-1.5 rounded-md transition-colors font-bold border border-white/10"
              >
                Çıkış
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-4">
        {!state.isLoggedIn ? (
          <PINEntry onLogin={handleLogin} />
        ) : state.isAdmin ? (
          <ManagerDashboard 
            sheetUrl={state.sheetUrl} 
            onUpdateUrl={updateSheetUrl} 
            onLogout={handleLogout}
            usePocketBase={state.usePocketBase}
            pocketBaseUrl={state.pocketBaseUrl}
            onToggleDatabase={toggleDatabase}
            onUpdatePocketBaseUrl={updatePocketBaseUrl}
          />
        ) : (
          <Dashboard 
            {...state}
            onReportAdded={addReport} 
            onImprovementReportAdded={addImprovementReport}
            onModemReportAdded={addModemReport}
            onDamageReportAdded={addDamageReport}
            onJobCompletionAdded={addJobCompletion}
            onVehicleLogAdded={addVehicleLog}
            onPortChangeAdded={addPortChange}
            onInventoryLogAdded={addInventoryLog}
            onKabloMaterialReportAdded={addKabloMaterialReport}
            onUpdateSheetUrl={updateSheetUrl}
          />
        )}
      </main>

      <footer className="bg-white border-t p-4 text-center text-slate-500 text-[10px] font-bold uppercase tracking-widest leading-loose">
        &copy; 2026 ATS SAHA - ATS SAHA HİZMETLERİ PORTALI
      </footer>
    </div>
    </ErrorBoundary>
  );
};

export default App;