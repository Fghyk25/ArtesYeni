import { Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, KabloMaterialReport, Announcement } from '../types';

const DB_NAME = 'ATS_Saha_DB';
const DB_VERSION = 1;
const STORES = {
  reports: 'reports',
  improvementReports: 'improvement_reports',
  modemReports: 'modem_reports',
  damageReports: 'damage_reports',
  jobCompletions: 'job_completions',
  vehicleLogs: 'vehicle_logs',
  portChanges: 'port_changes',
  inventoryLogs: 'inventory_logs',
  kabloMaterialReports: 'kablo_material_reports',
  announcements: 'announcements'
} as const;

class IndexedDBService {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        reject(new Error('Failed to open IndexedDB'));
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create object stores
        Object.values(STORES).forEach(storeName => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: 'id' });
          }
        });
      };
    });
  }

  private getStore(storeName: string, mode: IDBTransactionMode = 'readonly'): IDBObjectStore {
    if (!this.db) {
      throw new Error('Database not initialized');
    }
    const transaction = this.db.transaction(storeName, mode);
    return transaction.objectStore(storeName);
  }

  async add<T extends { id: string }>(storeName: string, data: T): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName, 'readwrite');
      const request = store.add(data);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getAll<T>(storeName: string): Promise<T[]> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getById<T>(storeName: string, id: string): Promise<T | undefined> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async update<T extends { id: string }>(storeName: string, data: T): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName, 'readwrite');
      const request = store.put(data);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async delete(storeName: string, id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName, 'readwrite');
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async clear(storeName: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName, 'readwrite');
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getPendingItems<T extends { status: string }>(storeName: string): Promise<T[]> {
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => {
        const items = request.result.filter(item => item.status === 'pending');
        resolve(items);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async syncWithServer<T extends { id: string; status: string }>(
    storeName: string,
    serverItems: T[],
    syncFn: (item: T) => Promise<void>
  ): Promise<void> {
    // Get all local items
    const localItems = await this.getAll<T>(storeName);
    
    // Find items that need to be synced
    const pendingItems = localItems.filter(item => item.status === 'pending');
    
    // Sync pending items to server
    for (const item of pendingItems) {
      try {
        await syncFn(item);
        // Update status to 'sent' after successful sync
        await this.update(storeName, { ...item, status: 'sent' });
      } catch (error) {
        console.error('Failed to sync item:', error);
        // Keep status as 'pending' for retry
      }
    }

    // Update local data with server data
    for (const serverItem of serverItems) {
      const localItem = localItems.find(item => item.id === serverItem.id);
      if (!localItem || localItem.status === 'pending') {
        await this.update(storeName, serverItem);
      }
    }
  }
}

export const indexedDBService = new IndexedDBService();

// Type-specific methods for convenience
export const db = {
  reports: {
    add: (report: Report) => indexedDBService.add(STORES.reports, report),
    getAll: () => indexedDBService.getAll<Report>(STORES.reports),
    getById: (id: string) => indexedDBService.getById<Report>(STORES.reports, id),
    update: (report: Report) => indexedDBService.update(STORES.reports, report),
    delete: (id: string) => indexedDBService.delete(STORES.reports, id),
    clear: () => indexedDBService.clear(STORES.reports),
    getPending: () => indexedDBService.getPendingItems<Report>(STORES.reports)
  },
  improvementReports: {
    add: (report: ImprovementReport) => indexedDBService.add(STORES.improvementReports, report),
    getAll: () => indexedDBService.getAll<ImprovementReport>(STORES.improvementReports),
    getById: (id: string) => indexedDBService.getById<ImprovementReport>(STORES.improvementReports, id),
    update: (report: ImprovementReport) => indexedDBService.update(STORES.improvementReports, report),
    delete: (id: string) => indexedDBService.delete(STORES.improvementReports, id),
    clear: () => indexedDBService.clear(STORES.improvementReports),
    getPending: () => indexedDBService.getPendingItems<ImprovementReport>(STORES.improvementReports)
  },
  modemReports: {
    add: (report: ModemSetupReport) => indexedDBService.add(STORES.modemReports, report),
    getAll: () => indexedDBService.getAll<ModemSetupReport>(STORES.modemReports),
    getById: (id: string) => indexedDBService.getById<ModemSetupReport>(STORES.modemReports, id),
    update: (report: ModemSetupReport) => indexedDBService.update(STORES.modemReports, report),
    delete: (id: string) => indexedDBService.delete(STORES.modemReports, id),
    clear: () => indexedDBService.clear(STORES.modemReports),
    getPending: () => indexedDBService.getPendingItems<ModemSetupReport>(STORES.modemReports)
  },
  damageReports: {
    add: (report: DamageReport) => indexedDBService.add(STORES.damageReports, report),
    getAll: () => indexedDBService.getAll<DamageReport>(STORES.damageReports),
    getById: (id: string) => indexedDBService.getById<DamageReport>(STORES.damageReports, id),
    update: (report: DamageReport) => indexedDBService.update(STORES.damageReports, report),
    delete: (id: string) => indexedDBService.delete(STORES.damageReports, id),
    clear: () => indexedDBService.clear(STORES.damageReports),
    getPending: () => indexedDBService.getPendingItems<DamageReport>(STORES.damageReports)
  },
  jobCompletions: {
    add: (report: JobCompletionReport) => indexedDBService.add(STORES.jobCompletions, report),
    getAll: () => indexedDBService.getAll<JobCompletionReport>(STORES.jobCompletions),
    getById: (id: string) => indexedDBService.getById<JobCompletionReport>(STORES.jobCompletions, id),
    update: (report: JobCompletionReport) => indexedDBService.update(STORES.jobCompletions, report),
    delete: (id: string) => indexedDBService.delete(STORES.jobCompletions, id),
    clear: () => indexedDBService.clear(STORES.jobCompletions),
    getPending: () => indexedDBService.getPendingItems<JobCompletionReport>(STORES.jobCompletions)
  },
  vehicleLogs: {
    add: (log: VehicleLog) => indexedDBService.add(STORES.vehicleLogs, log),
    getAll: () => indexedDBService.getAll<VehicleLog>(STORES.vehicleLogs),
    getById: (id: string) => indexedDBService.getById<VehicleLog>(STORES.vehicleLogs, id),
    update: (log: VehicleLog) => indexedDBService.update(STORES.vehicleLogs, log),
    delete: (id: string) => indexedDBService.delete(STORES.vehicleLogs, id),
    clear: () => indexedDBService.clear(STORES.vehicleLogs),
    getPending: () => indexedDBService.getPendingItems<VehicleLog>(STORES.vehicleLogs)
  },
  portChanges: {
    add: (report: PortChangeReport) => indexedDBService.add(STORES.portChanges, report),
    getAll: () => indexedDBService.getAll<PortChangeReport>(STORES.portChanges),
    getById: (id: string) => indexedDBService.getById<PortChangeReport>(STORES.portChanges, id),
    update: (report: PortChangeReport) => indexedDBService.update(STORES.portChanges, report),
    delete: (id: string) => indexedDBService.delete(STORES.portChanges, id),
    clear: () => indexedDBService.clear(STORES.portChanges),
    getPending: () => indexedDBService.getPendingItems<PortChangeReport>(STORES.portChanges)
  },
  inventoryLogs: {
    add: (log: InventoryLog) => indexedDBService.add(STORES.inventoryLogs, log),
    getAll: () => indexedDBService.getAll<InventoryLog>(STORES.inventoryLogs),
    getById: (id: string) => indexedDBService.getById<InventoryLog>(STORES.inventoryLogs, id),
    update: (log: InventoryLog) => indexedDBService.update(STORES.inventoryLogs, log),
    delete: (id: string) => indexedDBService.delete(STORES.inventoryLogs, id),
    clear: () => indexedDBService.clear(STORES.inventoryLogs),
    getPending: () => indexedDBService.getPendingItems<InventoryLog>(STORES.inventoryLogs)
  },
  kabloMaterialReports: {
    add: (report: KabloMaterialReport) => indexedDBService.add(STORES.kabloMaterialReports, report),
    getAll: () => indexedDBService.getAll<KabloMaterialReport>(STORES.kabloMaterialReports),
    getById: (id: string) => indexedDBService.getById<KabloMaterialReport>(STORES.kabloMaterialReports, id),
    update: (report: KabloMaterialReport) => indexedDBService.update(STORES.kabloMaterialReports, report),
    delete: (id: string) => indexedDBService.delete(STORES.kabloMaterialReports, id),
    clear: () => indexedDBService.clear(STORES.kabloMaterialReports),
    getPending: () => indexedDBService.getPendingItems<KabloMaterialReport>(STORES.kabloMaterialReports)
  },
  announcements: {
    add: (announcement: Announcement) => indexedDBService.add(STORES.announcements, announcement),
    getAll: () => indexedDBService.getAll<Announcement>(STORES.announcements),
    getById: (id: string) => indexedDBService.getById<Announcement>(STORES.announcements, id),
    update: (announcement: Announcement) => indexedDBService.update(STORES.announcements, announcement),
    delete: (id: string) => indexedDBService.delete(STORES.announcements, id),
    clear: () => indexedDBService.clear(STORES.announcements)
  }
};