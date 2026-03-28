import React from 'react';
import { Database, Server } from 'lucide-react';

interface DatabaseToggleProps {
  usePocketBase: boolean;
  onToggle: () => void;
  pocketBaseUrl: string;
  onUpdatePocketBaseUrl: (url: string) => void;
}

export const DatabaseToggle: React.FC<DatabaseToggleProps> = ({
  usePocketBase,
  onToggle,
  pocketBaseUrl,
  onUpdatePocketBaseUrl
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Veritabanı Ayarları</h3>
        <button
          onClick={onToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            usePocketBase ? 'bg-indigo-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              usePocketBase ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      
      <div className="flex items-center space-x-2 mb-3">
        {usePocketBase ? (
          <>
            <Database className="h-5 w-5 text-indigo-600" />
            <span className="text-sm font-medium text-gray-700">PocketBase</span>
          </>
        ) : (
          <>
            <Server className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-700">Google Sheets</span>
          </>
        )}
      </div>

      {usePocketBase && (
        <div className="mt-3">
          <label htmlFor="pocketBaseUrl" className="block text-sm font-medium text-gray-700 mb-1">
            PocketBase URL
          </label>
          <input
            type="text"
            id="pocketBaseUrl"
            value={pocketBaseUrl}
            onChange={(e) => onUpdatePocketBaseUrl(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="http://127.0.0.1:8090"
          />
        </div>
      )}

      <div className="mt-3 text-xs text-gray-500">
        {usePocketBase 
          ? "PocketBase kullanmak için PocketBase sunucusunun çalıştığından emin olun." 
          : "Google Sheets kullanmak için Apps Script'in doğru yapılandırıldığından emin olun."
        }
      </div>
    </div>
  );
};