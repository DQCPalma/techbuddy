'use client';

import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppLogo, type AppLogoKey } from '@/components/techbuddy/app-logo';

interface ModuleCardProps {
  slug: string;
  title: string;
  description: string;
  logo: AppLogoKey;
  color: string;
  lessonsCount: number;
  progressPercent: number;
  isCompleted: boolean;
  index: number;
}

export function ModuleCard({ slug, title, description, logo, color, lessonsCount, progressPercent, isCompleted, index }: ModuleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link href={`/modulo/${slug}`} className="block group">
        <div className="bg-card rounded-2xl p-6 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 group-hover:-translate-y-1 border border-border/50 h-full">
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${color}18` }}
            >
              <AppLogo app={logo} color={color} className="w-8 h-8" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-display font-bold text-foreground truncate">{title}</h3>
                {isCompleted && <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />}
              </div>
              <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{description}</p>
              <div className="mt-3 flex items-center gap-3">
                <Progress value={progressPercent} className="h-2 flex-1" />
                <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">{progressPercent}%</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{lessonsCount} {lessonsCount === 1 ? 'lição' : 'lições'}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
