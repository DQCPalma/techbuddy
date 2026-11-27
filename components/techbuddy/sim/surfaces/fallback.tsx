'use client';

import { Construction } from 'lucide-react';
import type { SurfaceProps } from '@/lib/sim/types';

export function FallbackSurface({ scenario }: SurfaceProps) {
  return (
    <div className="aspect-video min-h-[320px] flex flex-col items-center justify-center text-center bg-muted rounded-xl p-6">
      <Construction className="w-10 h-10 text-muted-foreground mb-3" />
      <p className="font-medium text-sm">Ambiente de simulação para “{scenario.app}” em preparação.</p>
    </div>
  );
}
