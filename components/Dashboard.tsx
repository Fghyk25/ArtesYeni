import React, { useState, useEffect } from 'react';
import { ReportForm } from './ReportForm';
import { ImprovementForm } from './ImprovementForm';
import { ModemSetupForm } from './ModemSetupForm';
import { DamageReportForm } from './DamageReportForm';
import { JobCompletionForm } from './JobCompletionForm';
import { VehicleLogForm } from './VehicleLogForm';
import { PortChangeForm } from './PortChangeForm';
import { InventoryForm } from './InventoryForm';
import { KabloMaterialForm } from './KabloMaterialForm';
import { ReportList } from './ReportList';
import { ConfigTab } from './ConfigTab';
import { Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, Announcement, KabloMaterialReport } from '../types';
import { 
  LayoutGrid, 
  ClipboardList, 
  Settings, 
  Router, 
  AlertTriangle, 
  CheckCircle, 
  Car, 
  Shuffle, 
  Package,
  ChevronDown,
  X,
  Users,
  Trophy,
  Bell,
  Clock,
  RefreshCw,
  Zap
} from 'lucide-react';

interface DashboardProps {
  ekipKodu: string;
  reports: Report[];
  improvementReports: ImprovementReport[];
  modemReports: ModemSetupReport[];
  damageReports: DamageReport[];
  jobCompletions: JobCompletionReport[];
  vehicleLogs: VehicleLog[];
  portChanges: PortChangeReport[];
  inventoryLogs: InventoryLog[];
  kabloMaterialReports: KabloMaterialReport[];
  sheetUrl?: string;
  usePocketBase?: boolean;
  pocketBaseUrl?: string;
  onReportAdded: (report: Report) => void;
  onImprovementReportAdded: (report: ImprovementReport) => void;
  onModemReportAdded: (report: ModemSetupReport) => void;
  onDamageReportAdded: (report: DamageReport) => void;
  onJobCompletionAdded: (report: JobCompletionReport) => void;
  onVehicleLogAdded: (report: VehicleLog) => void;
  onPortChangeAdded: (report: PortChangeReport) => void;
  onInventoryLogAdded: (log: InventoryLog) => void;
  onKabloMaterialReportAdded: (report: KabloMaterialReport) => void;
  onUpdateSheetUrl: (url: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  ekipKodu, reports, improvementReports, modemReports, damageReports, 
  jobCompletions, vehicleLogs, portChanges, inventoryLogs, kabloMaterialReports, sheetUrl, usePocketBase, pocketBaseUrl,
  onReportAdded, onImprovementReportAdded, onModemReportAdded, onDamageReportAdded, 
  onJobCompletionAdded, onVehicleLogAdded, onPortChangeAdded, onInventoryLogAdded, onKabloMaterialReportAdded, onUpdateSheetUrl 
}) => {
  const isKabloTeam = ['242FKABLO17599', '17600', '17601'].includes(ekipKodu);
  const [activeTab, setActiveTab] = useState<'problem' | 'improvement_notification' | 'improvement_production' | 'modem' | 'damage' | 'job' | 'vehicle' | 'port' | 'inventory' | 'history' | 'notices' | 'kablo_material'>('vehicle');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loadingNotices, setLoadingNotices] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  
  const getTodayStr = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${day}.${month}.${year}`;
  };
  const todayStr = getTodayStr();

  const fetchAnnouncements = async () => {
    if (!sheetUrl) return;
    setLoadingNotices(true);
    setFetchError(null);
    try {
      const response = await fetch(sheetUrl);
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const json = await response.json();
      const allNotices = json["Duyurular"] || [];
      const myNotices = allNotices
        .filter((n: any) => {
          const target = String(n["Hedef Ekip"] || "").trim().toUpperCase();
          const currentEkip = String(ekipKodu || "").trim().toUpperCase();
          const timestamp = String(n["Zaman Damgası"] || "");
          
          const isTargetMatch = target === currentEkip || target === 'HEPSİ';
          
          return isTargetMatch;
        })
        .map((n: any) => ({
          id: n.id || Math.random().toString(36).substr(2, 9),
          timestamp: n["Zaman Damgası"] || "",
          targetTeam: n["Hedef Ekip"] || "",
          title: n["Başlık"] || "",
          message: n["Mesaj"] || "",
          sender: n["Yönetici"] || "",
          reportType: 'announcement' as const
        }));
      setAnnouncements(myNotices);
    } catch (err) {
      setFetchError("Duyurular yüklenemedi");
    } finally {
      setLoadingNotices(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, [sheetUrl, ekipKodu]);

  const tabs = [
    { id: 'vehicle', label: 'Araç KM', icon: Car },
    { id: 'problem', label: 'Sorun Bildir', icon: AlertTriangle },
    { id: 'improvement_notification', label: 'İyileştirme Bildir', icon: Trophy },
    { id: 'improvement_production', label: 'İyileştirme İmalat', icon: Zap },
    { id: 'modem', label: 'Modem Kurulum', icon: Router },
    { id: 'damage', label: 'Hasar Tespit', icon: AlertTriangle },
    { id: 'job', label: 'İş Tamamlama', icon: CheckCircle },
    { id: 'port', label: 'Port Değişim', icon: Shuffle },
    { id: 'inventory', label: 'Envanter', icon: Package },
    ...(isKabloTeam ? [{ id: 'kablo_material', label: 'Kablo Malzeme', icon: Package }] : []),
    { id: 'history', label: 'Geçmiş', icon: Clock },
    { id: 'notices', label: 'Duyurular', icon: Bell },
    { id: 'settings', label: 'Ayarlar', icon: Settings }
  ];

  const renderTabContent = () => {
    const baseUrl = usePocketBase ? pocketBaseUrl : sheetUrl;
    
    switch (activeTab) {
      case 'problem':
        return (
          <ReportForm
            ekipKodu={ekipKodu}
            onReportAdded={onReportAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'improvement_notification':
        return (
          <ImprovementForm
            ekipKodu={ekipKodu}
            onReportAdded={onImprovementReportAdded}
            apiUrl={baseUrl || ''}
            improvementType="bildirim"
            usePocketBase={usePocketBase}
          />
        );
      case 'improvement_production':
        return (
          <ImprovementForm
            ekipKodu={ekipKodu}
            onReportAdded={onImprovementReportAdded}
            apiUrl={baseUrl || ''}
            improvementType="imalat"
            usePocketBase={usePocketBase}
          />
        );
      case 'modem':
        return (
          <ModemSetupForm
            ekipKodu={ekipKodu}
            onReportAdded={onModemReportAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'damage':
        return (
          <DamageReportForm
            ekipKodu={ekipKodu}
            onReportAdded={onDamageReportAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'job':
        return (
          <JobCompletionForm
            ekipKodu={ekipKodu}
            onReportAdded={onJobCompletionAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'vehicle':
        return (
          <VehicleLogForm
            ekipKodu={ekipKodu}
            onReportAdded={onVehicleLogAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'port':
        return (
          <PortChangeForm
            ekipKodu={ekipKodu}
            onReportAdded={onPortChangeAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'inventory':
        return (
          <InventoryForm
            ekipKodu={ekipKodu}
            onReportAdded={onInventoryLogAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'kablo_material':
        return (
          <KabloMaterialForm
            ekipKodu={ekipKodu}
            onReportAdded={onKabloMaterialReportAdded}
            apiUrl={baseUrl || ''}
            usePocketBase={usePocketBase}
          />
        );
      case 'history':
        return (
          <ReportList
            reports={reports}
            improvementReports={improvementReports}
            modemReports={modemReports}
            damageReports={damageReports}
            jobCompletions={jobCompletions}
            vehicleLogs={vehicleLogs}
            portChanges={portChanges}
            inventoryLogs={inventoryLogs}
            kabloMaterialReports={kabloMaterialReports}
            ekipKodu={ekipKodu}
          />
        );
      case 'notices':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Duyurular</h3>
              <button onClick={fetchAnnouncements} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200">
                <RefreshCw size={16} className={loadingNotices ? 'animate-spin' : ''} />
              </button>
            </div>
            {loadingNotices ? (
              <div className="text-center py-8 text-slate-500">Yükleniyor...</div>
            ) : fetchError ? (
              <div className="text-center py-8 text-red-500">{fetchError}</div>
            ) : announcements.length === 0 ? (
              <div className="text-center py-8 text-slate-500">Henüz duyuru yok</div>
            ) : (
              <div className="space-y-4">
                {announcements.map((notice) => (
                  <div key={notice.id} className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-indigo-900">{notice.title}</h4>
                      <span className="text-xs text-indigo-600">{notice.timestamp}</span>
                    </div>
                    <p className="text-slate-700">{notice.message}</p>
                    <div className="mt-2 text-xs text-indigo-600">
                      {notice.sender} • {notice.targetTeam}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'settings':
        return (
          <ConfigTab sheetUrl={sheetUrl || ''} onUpdate={onUpdateSheetUrl} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">ATS SAHA HİZMETLERİ PORTALI</h2>
          <div className="text-sm text-slate-500">
            {ekipKodu} • {todayStr}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {renderTabContent()}
      </div>
    </div>
  );
};
