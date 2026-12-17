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
      className="border-b border-slate-200 bg-[#F1F5F9] px-4 py-2 text-xs text-[#0B1320]"
    >
      <div className="mx-auto max-w-6xl">
        <strong className="font-semibold">Offline:</strong> Showing saved pages from your device.
      </div>
    </div>
  );
}
