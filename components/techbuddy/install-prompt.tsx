'use client';

import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isStd = window.matchMedia?.('(display-mode: standalone)')?.matches ?? false;
    setIsStandalone(isStd);
    if (isStd) return;

    const handler = (e: any) => {
      e?.preventDefault?.();
      setDeferredPrompt(e);
      setShow(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt?.();
    setShow(false);
  };

  if (isStandalone || !show) return null;

  return (
    <div className="fixed bottom-20 right-6 z-40 bg-card border border-border rounded-2xl p-4 shadow-lg max-w-xs">
      <button onClick={() => setShow(false)} className="absolute top-2 right-2 p-1 rounded-lg hover:bg-muted">
        <X className="w-4 h-4" />
      </button>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Download className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-bold text-sm">Instalar TechBuddy</p>
          <p className="text-xs text-muted-foreground mt-0.5">Instala no teu computador para aceder rapidamente!</p>
          <button onClick={handleInstall} className="mt-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">
            Instalar
          </button>
        </div>
      </div>
    </div>
  );
}
