import { WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      className="border-b border-[#D97706]/35 bg-[#0B1320] px-4 py-2 text-xs text-white"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <WifiOff className="h-3.5 w-3.5 text-[#D97706]" />
        <span>
          <strong>Offline Mode:</strong> Viewing cached Acadiana Visuals archive data.
        </span>
      </div>
    </div>
  );
}
