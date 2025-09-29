import React from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { useApp } from '../contexts/hooks';

const OfflineIndicator = () => {
  const { isOffline } = useApp();

  if (!isOffline) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-amber-500 text-white rounded-lg shadow-lg z-40">
      <div className="p-4 flex items-center space-x-3">
        <WifiOff className="w-5 h-5 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-medium">You're offline</p>
          <p className="text-xs opacity-90">
            Some features may be limited. Content will sync when you're back online.
          </p>
        </div>
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default OfflineIndicator;
