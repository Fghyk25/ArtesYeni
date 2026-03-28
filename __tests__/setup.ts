// Test setup file

// Mock IndexedDB for testing
const indexedDBMock = {
  open: jest.fn(() => ({
    onsuccess: null,
    onerror: null,
    onupgradeneeded: null,
    result: {
      objectStoreNames: {
        contains: jest.fn(() => false),
        createObjectStore: jest.fn()
      },
      transaction: jest.fn(() => ({
        objectStore: jest.fn(() => ({
          add: jest.fn(),
          getAll: jest.fn(),
          get: jest.fn(),
          put: jest.fn(),
          delete: jest.fn(),
          clear: jest.fn()
        }))
      }))
    }
  }))
};

// Mock fetch for API testing
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({}),
    status: 200
  })
) as jest.Mock;

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};
global.localStorage = localStorageMock;

// Mock window.matchMedia for responsive testing
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock performance API
Object.defineProperty(window, 'performance', {
  writable: true,
  value: {
    now: jest.fn(() => Date.now()),
    getEntriesByType: jest.fn(() => []),
    mark: jest.fn(),
    measure: jest.fn(),
  },
});

// Mock navigator.serviceWorker
Object.defineProperty(navigator, 'serviceWorker', {
  writable: true,
  value: {
    register: jest.fn(() => Promise.resolve({ scope: '/' })),
  },
});

// Mock IndexedDB
Object.defineProperty(window, 'indexedDB', {
  writable: true,
  value: indexedDBMock,
});

// Test utilities
export const createMockReport = (overrides = {}) => ({
  id: 'test-id',
  hizmetNo: '12345678',
  saha: 'Test Saha',
  kutu: 'Test Kutu',
  sorunTipi: 'GPON SEVİYE YOK',
  aciklama: 'Test açıklama',
  ekipKodu: 'TEST123',
  timestamp: new Date().toISOString(),
  status: 'sent' as const,
  reportType: 'problem' as const,
  ...overrides
});

export const createMockImprovementReport = (overrides = {}) => ({
  id: 'test-id',
  yerlesimAdi: 'Test Yerleşim',
  bakimTarihi: '01.01.2024',
  kabloDurumu: 'İYİ',
  menholDurumu: 'İYİ',
  direkDurumu: 'İYİ',
  direkDonanimDurumu: 'İYİ',
  kutuKabinDurumu: 'İYİ',
  takdirPuani: 100,
  ekipKodu: 'TEST123',
  timestamp: new Date().toISOString(),
  status: 'sent' as const,
  reportType: 'improvement' as const,
  ...overrides
});

export const waitFor = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const flushPromises = () => new Promise(resolve => setImmediate(resolve));