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
      className="border-b border-stone-300 bg-[#EBE8E1] text-xs text-[#1C1B1A]"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-center px-5 py-2 text-center sm:px-6">
        <span>
          <strong className="font-medium">Offline Archive Mode</strong> — Viewing cached Acadiana
          Visuals field records.
        </span>
      </div>
    </div>
  );
}
