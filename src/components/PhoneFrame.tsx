import React from 'react';
import {
  BarChart3,
  CalendarDays,
  FileText,
  Home,
  Tv,
  Plus,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTab } from '../types/kontenly';

interface PhoneFrameProps {
  frameId: string;
  activeTab: AppTab;
  onTabChange?: (tab: AppTab) => void;
  screenTitle: string;
  screenSubtitle?: string;
  headerActionIcon?: React.ReactNode;
  headerActionVariant?: 'yellow' | 'sage';
  onHeaderActionClick?: () => void;
  headerActionLabel?: string;
  interactive?: boolean;
  heightClass?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'kalender', label: 'Kalender', icon: CalendarDays },
  { id: 'konten', label: 'Konten', icon: FileText },
  { id: 'monitor', label: 'Monitor', icon: Tv },
  { id: 'laporan', label: 'Laporan', icon: BarChart3 },
];

export function PhoneFrame({
  frameId,
  activeTab,
  onTabChange,
  screenTitle,
  screenSubtitle,
  headerActionIcon,
  headerActionVariant = 'yellow',
  onHeaderActionClick,
  headerActionLabel = 'Aksi cepat',
  interactive = false,
  heightClass = 'h-[580px]',
  children,
}: PhoneFrameProps) {
  const headerBoxBg =
    headerActionVariant === 'yellow'
      ? 'bg-[#FACC15] text-[#121311] border-[#121311]'
      : 'bg-[#EAECE6] text-[#121311] border-[#D5D9CE]';

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[360px] flex-col overflow-hidden rounded-[2rem] border-[2.5px] border-[#121311] bg-white shadow-[0_18px_40px_-18px_rgba(18,19,17,0.22)] ${heightClass}`}
    >
      {/* Top black device bar with 3 colored dots and Kontenly title */}
      <div className="flex shrink-0 items-center justify-between bg-[#121311] px-4 py-2.5 text-white">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <span className="font-display text-xs font-bold tracking-wide text-white">
          Kontenly
        </span>
        <span className="w-10 text-right font-mono text-[10px] text-white/60">
          WIB
        </span>
      </div>

      {/* Screen Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#EAECE6] bg-white px-4 py-3">
        <div className="min-w-0 pr-2">
          {screenSubtitle && (
            <p className="truncate text-[11px] font-medium text-[#5C6058]">
              {screenSubtitle}
            </p>
          )}
          <h3 className="truncate font-display text-base font-bold text-[#121311]">
            {screenTitle}
          </h3>
        </div>
        {onHeaderActionClick ? (
          <button
            type="button"
            onClick={onHeaderActionClick}
            aria-label={headerActionLabel}
            title={headerActionLabel}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121311] ${headerBoxBg}`}
          >
            {headerActionIcon ?? <Plus className="h-4 w-4" />}
          </button>
        ) : (
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${headerBoxBg}`}
            aria-hidden="true"
          >
            {headerActionIcon ?? <Sparkles className="h-4 w-4" />}
          </div>
        )}
      </div>

      {/* Scrollable Screen Body */}
      <div className="phone-scroll relative flex-1 overflow-y-auto bg-[#FCFCFA] px-3.5 py-3.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom 5-Item Navigation Bar */}
      <nav
        aria-label="Navigasi aplikasi Kontenly"
        className="grid shrink-0 grid-cols-5 items-center gap-0.5 border-t border-[#EAECE6] bg-white px-2 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange?.(item.id)}
              disabled={!interactive && !onTabChange}
              className={`relative flex min-h-[44px] flex-col items-center justify-center rounded-full px-1 py-1 text-[10px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#121311] ${
                interactive || onTabChange ? 'cursor-pointer' : 'cursor-default'
              } ${isActive ? 'text-[#121311]' : 'text-[#5C6058] hover:text-[#121311]'}`}
            >
              {isActive && (
                <motion.span
                  layoutId={interactive ? `nav-pill-${frameId}` : undefined}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0.5 rounded-full border-[1.5px] border-[#121311] bg-[#FACC15]"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10 mt-0.5 truncate whitespace-nowrap leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
