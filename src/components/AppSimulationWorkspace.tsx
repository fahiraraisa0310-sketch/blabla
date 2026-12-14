import { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  FileText,
  Home,
  PencilLine,
  Plus,
  RotateCcw,
  Sparkles,
  Tv,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AppTab,
  ContentItem,
  ContentStatus,
  WeekBucket,
} from '../types/kontenly';
import { AnimatedNumber } from './AnimatedNumber';
import {
  AddContentSheet,
  HomeScreen,
  KalenderScreen,
  KontenScreen,
  LaporanScreen,
  MonitorScreen,
  UpdateMetricsSheet,
} from './InteractiveAppScreens';
import { PhoneFrame } from './PhoneFrame';

interface AppSimulationWorkspaceProps {
  items: ContentItem[];
  onExit: () => void;
  onAddContent: (item: Omit<ContentItem, 'id' | 'metrics'>) => void;
  onUpdateStatus: (id: string, status: ContentStatus) => void;
  onUpdateMetrics: (
    id: string,
    metrics: { views: number; likes: number; comments: number; shares: number },
    weekBucket: WeekBucket
  ) => void;
  onResetDemo: () => void;
  initialTab?: AppTab;
}

const TAB_META: Record<
  AppTab,
  { title: string; subtitle: string; variant: 'yellow' | 'sage' }
> = {
  home: {
    title: 'Dashboard Overview',
    subtitle: 'Ringkasan jadwal & progres',
    variant: 'yellow',
  },
  kalender: {
    title: 'Content Calendar',
    subtitle: 'Jadwal mingguan konten',
    variant: 'yellow',
  },
  konten: {
    title: 'Daftar Konten',
    subtitle: 'Ide, caption & status',
    variant: 'sage',
  },
  monitor: {
    title: 'Monitor Platform',
    subtitle: 'Pantauan Instagram & TikTok',
    variant: 'sage',
  },
  laporan: {
    title: 'Performance Report',
    subtitle: 'Evaluasi metrik & mingguan',
    variant: 'yellow',
  },
};

export function AppSimulationWorkspace({
  items,
  onExit,
  onAddContent,
  onUpdateStatus,
  onUpdateMetrics,
  onResetDemo,
  initialTab = 'home',
}: AppSimulationWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<AppTab>(initialTab);
  const [selectedDate, setSelectedDate] = useState<number>(14);
  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [addSheetDate, setAddSheetDate] = useState<number>(14);
  const [metricSheetOpen, setMetricSheetOpen] = useState(false);
  const [metricTargetId, setMetricTargetId] = useState<string | undefined>(
    undefined
  );

  const meta = TAB_META[activeTab];

  const totalCount = items.length;
  const publishedCount = items.filter((i) => i.status === 'Published').length;
  const inProgressCount = items.filter(
    (i) => i.status === 'In Progress'
  ).length;
  const toDoCount = items.filter((i) => i.status === 'To Do').length;
  const totalViews = items.reduce((acc, i) => acc + i.metrics.views, 0);
  const totalLikes = items.reduce((acc, i) => acc + i.metrics.likes, 0);

  const handleOpenAdd = (dateOverride?: number) => {
    setAddSheetDate(dateOverride ?? selectedDate);
    setAddSheetOpen(true);
  };

  const handleOpenMetrics = (itemId?: string) => {
    setMetricTargetId(itemId);
    setMetricSheetOpen(true);
  };

  const handleHeaderAction = () => {
    if (activeTab === 'monitor' || activeTab === 'laporan') {
      handleOpenMetrics();
    } else {
      handleOpenAdd();
    }
  };

  const headerActionIcon =
    activeTab === 'monitor' || activeTab === 'laporan' ? (
      <PencilLine className="h-4 w-4" />
    ) : activeTab === 'kalender' ? (
      <CalendarDays className="h-4 w-4" />
    ) : (
      <Plus className="h-4 w-4" />
    );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#EAECE6]/55 text-[#121311]"
    >
      {/* Top Workspace Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D5D9CE] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D5D9CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#121311] transition-colors hover:border-[#121311] hover:bg-[#EAECE6]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121311]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="whitespace-nowrap">Kembali ke Beranda</span>
            </button>
            <span className="hidden font-display text-lg font-bold tracking-tight text-[#121311] sm:inline">
              Kontenly
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D5D9CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C6058] transition-colors hover:border-[#121311] hover:text-[#121311]"
              title="Kembalikan data awal demo"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden whitespace-nowrap sm:inline">
                Reset Demo
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenAdd()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#121311] bg-[#FACC15] px-4 py-1.5 text-xs font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span className="whitespace-nowrap">Tambah Konten</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Studio Layout */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:py-10">
        {/* Left/Center: Live Phone Workspace */}
        <div className="flex flex-col items-center lg:col-span-5">
          <PhoneFrame
            frameId="interactive-workspace"
            activeTab={activeTab}
            onTabChange={setActiveTab}
            screenTitle={meta.title}
            screenSubtitle={meta.subtitle}
            headerActionIcon={headerActionIcon}
            headerActionVariant={meta.variant}
            headerActionLabel={
              activeTab === 'monitor' || activeTab === 'laporan'
                ? 'Input atau perbarui performa'
                : 'Tambah konten baru'
            }
            onHeaderActionClick={handleHeaderAction}
            interactive
            heightClass="h-[620px]"
          >
            {activeTab === 'home' && (
              <HomeScreen
                items={items}
                onNavigateTab={setActiveTab}
                interactive
              />
            )}
            {activeTab === 'kalender' && (
              <KalenderScreen
                items={items}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                onUpdateStatus={onUpdateStatus}
                onOpenQuickAddForDate={(day) => handleOpenAdd(day)}
                interactive
              />
            )}
            {activeTab === 'konten' && (
              <KontenScreen
                items={items}
                onUpdateStatus={onUpdateStatus}
                onOpenAddModal={() => handleOpenAdd()}
                interactive
              />
            )}
            {activeTab === 'monitor' && (
              <MonitorScreen
                items={items}
                onSelectForMetrics={(id) => handleOpenMetrics(id)}
                interactive
              />
            )}
            {activeTab === 'laporan' && (
              <LaporanScreen
                items={items}
                onOpenMetricModal={() => handleOpenMetrics()}
                interactive
              />
            )}
          </PhoneFrame>
        </div>

        {/* Right: Companion Control & Live Telemetry Panel */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-3xl border border-[#D5D9CE] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5C6058]">
                  Simulasi Aplikasi Interaktif
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#121311] sm:text-3xl">
                  Kelola Konten Secara Langsung
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenAdd()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#121311] bg-[#121311] px-4 py-2 text-xs font-bold text-white transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <Plus className="h-3.5 w-3.5 text-[#FACC15]" />
                  Buat Konten Baru
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('laporan');
                    handleOpenMetrics();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#121311] bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <PencilLine className="h-3.5 w-3.5" />
                  Input Data Performa
                </button>
              </div>
            </div>

            {/* Live Summary Bar */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-3.5">
                <p className="text-xs font-medium text-[#5C6058]">Total Konten</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
                  <AnimatedNumber value={totalCount} />
                </p>
                <p className="mt-1 text-[11px] text-[#5C6058]">
                  {publishedCount} Published · {inProgressCount} Progress ·{' '}
                  {toDoCount} To Do
                </p>
              </div>

              <div className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-3.5">
                <p className="text-xs font-medium text-[#5C6058]">Total Views</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
                  <AnimatedNumber value={totalViews} />
                </p>
                <p className="mt-1 text-[11px] text-[#5C6058]">
                  Akumulasi M1–M4
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-3.5 sm:col-span-1">
                <p className="text-xs font-medium text-[#5C6058]">Total Likes</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
                  <AnimatedNumber value={totalLikes} />
                </p>
                <p className="mt-1 text-[11px] text-[#5C6058]">
                  Interaksi terpantau
                </p>
              </div>
            </div>

            {/* Quick Tab Switcher */}
            <div className="mt-5 border-t border-[#EAECE6] pt-5">
              <p className="mb-2.5 text-xs font-semibold text-[#121311]">
                Pintasan Layar HP
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {(
                  [
                    { id: 'home', label: 'Home', icon: Home },
                    { id: 'kalender', label: 'Kalender', icon: CalendarDays },
                    { id: 'konten', label: 'Konten', icon: FileText },
                    { id: 'monitor', label: 'Monitor', icon: Tv },
                    { id: 'laporan', label: 'Laporan', icon: BarChart3 },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const isActive = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTab(t.id)}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-150 ${
                        isActive
                          ? 'border-[#121311] bg-[#FACC15] text-[#121311]'
                          : 'border-[#EAECE6] bg-white text-[#5C6058] hover:border-[#121311] hover:text-[#121311]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="whitespace-nowrap">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Try-It Guide */}
          <div className="rounded-3xl border border-[#D5D9CE] bg-white p-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#121311] bg-[#FACC15]">
                <Sparkles className="h-4 w-4 text-[#121311]" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#121311]">
                Eksplorasi Fitur Langsung
              </h2>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('kalender');
                  setSelectedDate(14);
                }}
                className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#121311]"
              >
                <p className="font-mono text-[11px] font-semibold text-[#5C6058]">
                  01. Kalender
                </p>
                <p className="mt-1 text-sm font-bold text-[#121311]">
                  Pilih Tanggal Jadwal
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C6058]">
                  Ketuk tanggal 11–17 untuk melihat agenda hari itu berubah
                  halus.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('konten')}
                className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#121311]"
              >
                <p className="font-mono text-[11px] font-semibold text-[#5C6058]">
                  02. Konten
                </p>
                <p className="mt-1 text-sm font-bold text-[#121311]">
                  Ubah Status Pengerjaan
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C6058]">
                  Ketuk status To Do / In Progress / Published dan cek angka
                  Home ikut naik.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('laporan')}
                className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#121311]"
              >
                <p className="font-mono text-[11px] font-semibold text-[#5C6058]">
                  03. Laporan
                </p>
                <p className="mt-1 text-sm font-bold text-[#121311]">
                  Simulasi Grafik Mingguan
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C6058]">
                  Perbarui views atau likes konten untuk melihat tinggi batang
                  M1–M4 bergerak.
                </p>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Modals for Adding Content & Updating Metrics */}
      <AnimatePresence>
        {addSheetOpen && (
          <AddContentSheet
            open={addSheetOpen}
            defaultDate={addSheetDate}
            onClose={() => setAddSheetOpen(false)}
            onSubmit={(newItem) => {
              onAddContent(newItem);
              setSelectedDate(newItem.dayOfMonth);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {metricSheetOpen && (
          <UpdateMetricsSheet
            open={metricSheetOpen}
            items={items}
            initialItemId={metricTargetId}
            onClose={() => setMetricSheetOpen(false)}
            onSave={onUpdateMetrics}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
