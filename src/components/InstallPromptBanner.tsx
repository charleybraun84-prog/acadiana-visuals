import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function InstallPromptBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIosSafari, setIsIosSafari] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      ('standalone' in navigator &&
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent;
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    setIsIosSafari(isIos && isSafari);

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  if (isStandalone || dismissed) return null;
  if (!deferredPrompt && !isIosSafari) return null;

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="border-b border-stone-300 bg-[#EBE8E1] text-[#57534E]">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-2.5 text-xs sm:px-6 sm:text-sm">
        <div>
          {deferredPrompt ? (
            <span>
              Install <span className="font-medium text-[#1C1B1A]">Acadiana Visuals</span> for
              offline field reading and standalone access.
            </span>
          ) : (
            <span>
              Install on iOS: tap <span className="font-medium text-[#1C1B1A]">Share</span> then{' '}
              <span className="font-medium text-[#1C1B1A]">Add to Home Screen</span>.
            </span>
          )}
        </div>

        <div className="flex items-center gap-5">
          {deferredPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="font-medium text-[#C87332] underline underline-offset-4 transition hover:text-[#1C1B1A]"
            >
              Install App
            </button>
          )}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss install prompt"
            className="text-[#57534E] transition hover:text-[#1C1B1A]"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
