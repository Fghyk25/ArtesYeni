import { Report, ImprovementReport, ModemSetupReport, DamageReport, JobCompletionReport, VehicleLog, PortChangeReport, InventoryLog, KabloMaterialReport, Announcement } from '../types';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

class ApiService {
  private baseUrl: string;
  private maxRetries = 3;
  private retryDelay = 1000;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private async fetchWithRetry<T>(
    endpoint: string,
    options: RequestInit = {},
    retries = this.maxRetries
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      if (retries > 0) {
        await this.delay(this.retryDelay);
        return this.fetchWithRetry<T>(endpoint, options, retries - 1);
      }
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      };
    }
  }

  async sendReport(report: Report): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addReport',
        data: report,
      }),
    });
  }

  async sendImprovementReport(report: ImprovementReport): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addImprovementReport',
        data: report,
      }),
    });
  }

  async sendModemReport(report: ModemSetupReport): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addModemReport',
        data: report,
      }),
    });
  }

  async sendDamageReport(report: DamageReport): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addDamageReport',
        data: report,
      }),
    });
  }

  async sendJobCompletion(report: JobCompletionReport): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addJobCompletion',
        data: report,
      }),
    });
  }

  async sendVehicleLog(log: VehicleLog): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addVehicleLog',
        data: log,
      }),
    });
  }

  async sendPortChange(report: PortChangeReport): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addPortChange',
        data: report,
      }),
    });
  }

  async sendInventoryLog(log: InventoryLog): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addInventoryLog',
        data: log,
      }),
    });
  }

  async sendKabloMaterialReport(report: KabloMaterialReport): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('', {
      method: 'POST',
      body: JSON.stringify({
        action: 'addKabloMaterialReport',
        data: report,
      }),
    });
  }

  async getAnnouncements(): Promise<ApiResponse<Announcement[]>> {
    return this.fetchWithRetry<Announcement[]>('Duyurular');
  }

  async testConnection(): Promise<ApiResponse<void>> {
    return this.fetchWithRetry<void>('test');
  }
}

export const createApiService = (baseUrl: string) => new ApiService(baseUrl);