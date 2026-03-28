import { Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, KabloMaterialReport, Announcement } from '../types';

// PocketBase types
interface PocketBaseRecord {
  id: string;
  created: string;
  updated: string;
}

interface PocketBaseUser extends PocketBaseRecord {
  email: string;
  name: string;
  avatar?: string;
  role: string;
  ekipKodu: string;
}

interface PocketBaseFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

class PocketBaseService {
  private baseUrl: string;
  private client: any; // PocketBase client instance

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    // Initialize PocketBase client
    // this.client = new PocketBase(baseUrl);
  }

  // Authentication methods
  async login(pin: string, isAdmin: boolean = false): Promise<{ user: PocketBaseUser; token: string }> {
    try {
      // For PIN-based authentication, we'll use a custom endpoint
      const response = await fetch(`${this.baseUrl}/api/collections/users/auth-with-pin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pin,
          isAdmin,
        }),
      });

      if (!response.ok) {
        throw new Error('Authentication failed');
      }

      const data = await response.json();
      return {
        user: data.record,
        token: data.token,
      };
    } catch (error) {
      throw new Error(`Login failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async logout(): Promise<void> {
    try {
      await fetch(`${this.baseUrl}/api/users/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.getToken()}`,
        },
      });
      localStorage.removeItem('pb_token');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  private getToken(): string | null {
    return localStorage.getItem('pb_token');
  }

  private setAuthHeaders(): HeadersInit {
    const token = this.getToken();
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }

  // Generic CRUD operations
  async create(collection: string, data: any): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.setAuthHeaders(),
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Failed to create record in ${collection}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Create operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async get(collection: string, id?: string, options?: any): Promise<any> {
    try {
      let url = `${this.baseUrl}/api/collections/${collection}/records`;
      if (id) {
        url += `/${id}`;
      }

      // Add query parameters if options provided
      if (options) {
        const params = new URLSearchParams();
        Object.entries(options).forEach(([key, value]) => {
          params.append(key, String(value));
        });
        url += `?${params.toString()}`;
      }

      const response = await fetch(url, {
        headers: this.setAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to get records from ${collection}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Get operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async update(collection: string, id: string, data: any): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...this.setAuthHeaders(),
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Failed to update record in ${collection}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Update operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async delete(collection: string, id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records/${id}`, {
        method: 'DELETE',
        headers: this.setAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to delete record from ${collection}`);
      }
    } catch (error) {
      throw new Error(`Delete operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // File upload
  async uploadFile(file: File, collection: string, recordId: string, fieldName: string): Promise<PocketBaseFile> {
    try {
      const formData = new FormData();
      formData.append(fieldName, file);

      const response = await fetch(
        `${this.baseUrl}/api/collections/${collection}/records/${recordId}`,
        {
          method: 'PATCH',
          headers: this.setAuthHeaders(),
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error('File upload failed');
      }

      const data = await response.json();
      return {
        id: data.id,
        name: file.name,
        size: file.size,
        type: file.type,
        url: `${this.baseUrl}/api/files/${collection}/${data.id}/${file.name}`,
      };
    } catch (error) {
      throw new Error(`File upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Report-specific methods
  async sendReport(report: Report): Promise<any> {
    return this.create('reports', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendImprovementReport(report: ImprovementReport): Promise<any> {
    return this.create('improvement_reports', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendModemReport(report: ModemSetupReport): Promise<any> {
    return this.create('modem_setups', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendDamageReport(report: DamageReport): Promise<any> {
    return this.create('damage_reports', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendJobCompletion(report: JobCompletionReport): Promise<any> {
    return this.create('job_completions', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendVehicleLog(log: VehicleLog): Promise<any> {
    return this.create('vehicle_logs', {
      ...log,
      ekipKodu: log.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendPortChange(report: PortChangeReport): Promise<any> {
    return this.create('port_changes', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendInventoryLog(log: InventoryLog): Promise<any> {
    return this.create('inventory_logs', {
      ...log,
      ekipKodu: log.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async sendKabloMaterialReport(report: KabloMaterialReport): Promise<any> {
    return this.create('kablo_material_reports', {
      ...report,
      ekipKodu: report.ekipKodu,
      timestamp: new Date().toISOString(),
    });
  }

  async getAnnouncements(): Promise<Announcement[]> {
    const response = await this.get('announcements', undefined, {
      sort: '-created',
    });
    return response.items || [];
  }

  async testConnection(): Promise<void> {
    try {
      await this.get('health');
    } catch (error) {
      throw new Error('Connection test failed');
    }
  }
}

export const createPocketBaseService = (baseUrl: string) => new PocketBaseService(baseUrl);