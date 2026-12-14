import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Eye,
  Heart,
  MessageSquare,
  PencilLine,
  Plus,
  Share2,
  TrendingUp,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CALENDAR_DAYS } from '../data/initialData';
import {
  AppTab,
  ContentItem,
  ContentPlatform,
  ContentStatus,
  WeekBucket,
} from '../types/kontenly';
import { AnimatedNumber } from './AnimatedNumber';

interface ScreenProps {
  items: ContentItem[];
  activeTab: AppTab;
  selectedDate: number;
  onSelectDate: (day: number) => void;
  onNavigateTab?: (tab: AppTab) => void;
  onUpdateStatus?: (id: string, status: ContentStatus) => void;
  onAddContent?: (newItem: Omit<ContentItem, 'id' | 'metrics'>) => void;
  onUpdateMetrics?: (
    id: string,
    metrics: { views: number; likes: number; comments: number; shares: number },
    weekBucket?: WeekBucket
  ) => void;
  interactive?: boolean;
  externalComposerOpen?: boolean;
  onExternalComposerClose?: () => void;
  externalMetricEditorOpen?: boolean;
  onExternalMetricEditorClose?: () => void;
}

const STATUS_ORDER: ContentStatus[] = ['To Do', 'In Progress', 'Published'];

function getStatusClasses(status: ContentStatus) {
  switch (status) {
    case 'Published':
      return 'bg-[#FACC15] text-[#121311] border-[#121311]';
    case 'In Progress':
      return 'bg-[#121311] text-white border-[#121311]';
    case 'To Do':
    default:
      return 'bg-[#EAECE6] text-[#121311] border-[#D5D9CE]';
  }
}

export function HomeScreen({
  items,
  onNavigateTab,
  interactive,
}: Pick<ScreenProps, 'items' | 'onNavigateTab' | 'interactive'>) {
  const totalCount = items.length;
  const publishedCount = items.filter((i) => i.status === 'Published').length;
  const inProgressCount = items.filter((i) => i.status === 'In Progress').length;
  const toDoCount = items.filter((i) => i.status === 'To Do').length;

  const nearestSchedule = useMemo(() => {
    const flagged = items.find(
      (i) => i.isNearestSchedule && i.status !== 'Published'
    );
    if (flagged) return flagged;
    const upcoming = items
      .filter((i) => i.status !== 'Published')
      .sort((a, b) => a.dayOfMonth - b.dayOfMonth);
    return upcoming[0] ?? items[0];
  }, [items]);

  const completionPct =
    totalCount > 0 ? Math.round((publishedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-3">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => interactive && onNavigateTab?.('konten')}
          className={`rounded-2xl border border-[#EAECE6] bg-white p-3 text-left transition-all duration-150 ${
            interactive ? 'cursor-pointer hover:-translate-y-0.5 hover:border-[#121311]' : 'cursor-default'
          }`}
        >
          <p className="text-[11px] font-medium text-[#5C6058]">Total Konten</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
            <AnimatedNumber value={totalCount} />
          </p>
        </button>

        <button
          type="button"
          onClick={() => interactive && onNavigateTab?.('konten')}
          className={`rounded-2xl border border-[#121311] bg-[#FACC15] p-3 text-left transition-all duration-150 ${
            interactive ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default'
          }`}
        >
          <p className="text-[11px] font-semibold text-[#121311]/80">Published</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
            <AnimatedNumber value={publishedCount} />
          </p>
        </button>

        <button
          type="button"
          onClick={() => interactive && onNavigateTab?.('konten')}
          className={`rounded-2xl border border-[#EAECE6] bg-[#EAECE6]/70 p-3 text-left transition-all duration-150 ${
            interactive ? 'cursor-pointer hover:-translate-y-0.5 hover:border-[#121311]' : 'cursor-default'
          }`}
        >
          <p className="text-[11px] font-medium text-[#5C6058]">In Progress</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
            <AnimatedNumber value={inProgressCount} />
          </p>
        </button>

        <button
          type="button"
          onClick={() => interactive && onNavigateTab?.('konten')}
          className={`rounded-2xl border border-[#EAECE6] bg-white p-3 text-left transition-all duration-150 ${
            interactive ? 'cursor-pointer hover:-translate-y-0.5 hover:border-[#121311]' : 'cursor-default'
          }`}
        >
          <p className="text-[11px] font-medium text-[#5C6058]">To Do</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#121311]">
            <AnimatedNumber value={toDoCount} />
          </p>
        </button>
      </div>

      {/* Jadwal Terdekat */}
      <div className="rounded-2xl border border-[#121311] bg-[#121311] p-3.5 text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FACC15]">
            <CalendarClock className="h-3.5 w-3.5" />
            Jadwal Terdekat
          </span>
          {interactive && onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab('kalender')}
              className="inline-flex items-center gap-0.5 text-[11px] font-medium text-white/80 hover:text-[#FACC15]"
            >
              Lihat Kalender
              <ArrowUpRight className="h-3 w-3" />
            </button>
          )}
        </div>
        {nearestSchedule ? (
          <div className="mt-2">
            <p className="font-display text-sm font-bold leading-snug text-white">
              {nearestSchedule.title}
            </p>
            <p className="mt-1 text-xs text-white/75">
              {nearestSchedule.platform} <span aria-hidden="true">•</span>{' '}
              {nearestSchedule.timeWib}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-white/75">
            Semua konten terjadwal sudah berstatus Published.
          </p>
        )}
      </div>

      {/* Progress Bar Card */}
      <div className="rounded-2xl border border-[#EAECE6] bg-white p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#121311]">Progres Publikasi</span>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#121311]">
            {completionPct}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EAECE6]">
          <motion.div
            initial={false}
            animate={{ width: `${completionPct}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-full bg-[#FACC15]"
          />
        </div>
        <p className="mt-2 text-[11px] text-[#5C6058]">
          {publishedCount} dari {totalCount} konten sudah dipublikasikan minggu ini.
        </p>
      </div>
    </div>
  );
}

export function KalenderScreen({
  items,
  selectedDate,
  onSelectDate,
  onUpdateStatus,
  interactive,
  onOpenQuickAddForDate,
}: Pick<
  ScreenProps,
  'items' | 'selectedDate' | 'onSelectDate' | 'onUpdateStatus' | 'interactive'
> & {
  onOpenQuickAddForDate?: (day: number) => void;
}) {
  const scheduledDates = useMemo(() => {
    const set = new Set<number>();
    items.forEach((item) => set.add(item.dayOfMonth));
    return set;
  }, [items]);

  const agendaItems = useMemo(
    () => items.filter((item) => item.dayOfMonth === selectedDate),
    [items, selectedDate]
  );

  return (
    <div className="space-y-3">
      {/* Weekly Calendar Strip */}
      <div className="rounded-2xl border border-[#EAECE6] bg-white p-3">
        <div className="mb-2.5 flex items-center justify-between">
          <p className="text-xs font-semibold text-[#121311]">Desember 2026</p>
          <span className="text-[11px] text-[#5C6058]">
            Kuning = Terjadwal
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {CALENDAR_DAYS.map((day) => {
            const isSelected = selectedDate === day.date;
            const hasSchedule = scheduledDates.has(day.date);

            return (
              <button
                key={day.date}
                type="button"
                onClick={() => onSelectDate(day.date)}
                className={`flex min-h-[50px] flex-col items-center justify-center rounded-xl border text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#121311] ${
                  isSelected
                    ? 'border-[#121311] bg-[#121311] text-white'
                    : hasSchedule
                      ? 'border-[#121311]/30 bg-[#FACC15] text-[#121311] hover:border-[#121311]'
                      : 'border-[#EAECE6] bg-[#FCFCFA] text-[#5C6058] hover:border-[#121311]/40'
                }`}
              >
                <span className="text-[9px] font-medium uppercase opacity-80">
                  {day.dayName}
                </span>
                <span className="mt-0.5 font-mono text-xs font-bold tabular-nums">
                  {day.date}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Agenda Card for Selected Date */}
      <div className="rounded-2xl border border-[#EAECE6] bg-white p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-display text-xs font-bold text-[#121311]">
            Agenda Tanggal {selectedDate}
          </h4>
          {interactive && onOpenQuickAddForDate && (
            <button
              type="button"
              onClick={() => onOpenQuickAddForDate(selectedDate)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#121311] bg-[#FACC15] px-2 py-1 text-[10px] font-semibold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5"
            >
              <Plus className="h-3 w-3" />
              Jadwalkan
            </button>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedDate}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2.5 space-y-2"
          >
            {agendaItems.length > 0 ? (
              agendaItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#EAECE6] bg-[#EAECE6]/55 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug text-[#121311]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#5C6058]">
                        {item.platform} <span aria-hidden="true">•</span>{' '}
                        {item.timeWib}
                      </p>
                    </div>
                    {interactive && onUpdateStatus ? (
                      <button
                        type="button"
                        onClick={() => {
                          const nextIndex =
                            (STATUS_ORDER.indexOf(item.status) + 1) %
                            STATUS_ORDER.length;
                          onUpdateStatus(item.id, STATUS_ORDER[nextIndex]);
                        }}
                        title="Klik untuk ubah status"
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-transform active:scale-95 ${getStatusClasses(item.status)}`}
                      >
                        {item.status}
                      </button>
                    ) : (
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getStatusClasses(item.status)}`}
                      >
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-[#D5D9CE] bg-[#FCFCFA] p-4 text-center">
                <p className="text-xs font-medium text-[#5C6058]">
                  Belum ada jadwal unggah pada tanggal {selectedDate}.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function KontenScreen({
  items,
  onUpdateStatus,
  onOpenAddModal,
  interactive,
}: Pick<ScreenProps, 'items' | 'onUpdateStatus' | 'interactive'> & {
  onOpenAddModal?: () => void;
}) {
  const [filter, setFilter] = useState<'Semua' | ContentStatus>('Semua');

  const filteredItems = useMemo(() => {
    if (filter === 'Semua') return items;
    return items.filter((item) => item.status === filter);
  }, [items, filter]);

  const filterTabs: ('Semua' | ContentStatus)[] = [
    'Semua',
    'To Do',
    'In Progress',
    'Published',
  ];

  return (
    <div className="space-y-2.5">
      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-1 items-center gap-1 overflow-x-auto rounded-xl bg-[#EAECE6] p-1">
          {filterTabs.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`flex-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[10px] font-semibold transition-colors duration-150 ${
                  active
                    ? 'bg-[#121311] text-white'
                    : 'text-[#5C6058] hover:text-[#121311]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {interactive && onOpenAddModal && (
        <button
          type="button"
          onClick={onOpenAddModal}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#121311] bg-[#FACC15] px-3 py-2 text-xs font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
        >
          <Plus className="h-3.5 w-3.5" />
          Tambah Ide & Jadwal Konten
        </button>
      )}

      {/* Content List */}
      <div className="space-y-2">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#EAECE6] bg-white p-3 transition-colors duration-150 hover:border-[#121311]/40"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold leading-snug text-[#121311]">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5C6058]">
                  {item.caption}
                </p>
              </div>
              {interactive && onUpdateStatus ? (
                <button
                  type="button"
                  onClick={() => {
                    const nextIndex =
                      (STATUS_ORDER.indexOf(item.status) + 1) %
                      STATUS_ORDER.length;
                    onUpdateStatus(item.id, STATUS_ORDER[nextIndex]);
                  }}
                  title="Klik untuk ganti status"
                  className={`shrink-0 cursor-pointer rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-transform active:scale-95 ${getStatusClasses(item.status)}`}
                >
                  {item.status}
                </button>
              ) : (
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getStatusClasses(item.status)}`}
                >
                  {item.status}
                </span>
              )}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-[#EAECE6] pt-2 text-[10px] font-medium text-[#5C6058]">
              <span>
                {item.platform} <span aria-hidden="true">·</span> Tgl{' '}
                {item.dayOfMonth} <span aria-hidden="true">·</span>{' '}
                {item.timeWib}
              </span>
              {interactive && (
                <span className="text-[10px] text-[#121311]/70">
                  Ketuk status untuk ubah
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MonitorScreen({
  items,
  interactive,
  onSelectForMetrics,
}: Pick<ScreenProps, 'items' | 'interactive'> & {
  onSelectForMetrics?: (itemId: string) => void;
}) {
  const publishedOrTracked = useMemo(
    () => items.filter((i) => i.status === 'Published' || i.metrics.views > 0),
    [items]
  );

  const platformSummary = useMemo(() => {
    const platforms: ContentPlatform[] = ['Instagram', 'TikTok'];
    return platforms.map((platform) => {
      const list = publishedOrTracked.filter((i) => i.platform === platform);
      const views = list.reduce((acc, cur) => acc + cur.metrics.views, 0);
      const likes = list.reduce((acc, cur) => acc + cur.metrics.likes, 0);
      const totalItems = items.filter((i) => i.platform === platform).length;
      return { platform, views, likes, totalItems };
    });
  }, [items, publishedOrTracked]);

  const topContent = useMemo(() => {
    if (publishedOrTracked.length === 0) return null;
    return [...publishedOrTracked].sort(
      (a, b) => b.metrics.views - a.metrics.views
    )[0];
  }, [publishedOrTracked]);

  return (
    <div className="space-y-3">
      {/* Platform Breakdown */}
      <div className="grid grid-cols-2 gap-2.5">
        {platformSummary.map((p) => (
          <div
            key={p.platform}
            className="rounded-2xl border border-[#EAECE6] bg-white p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#121311]">
                {p.platform}
              </span>
              <span className="font-mono text-[10px] text-[#5C6058] tabular-nums">
                {p.totalItems} konten
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-[#121311]">
              <AnimatedNumber value={p.views} />
            </p>
            <p className="text-[10px] text-[#5C6058]">
              Views <span aria-hidden="true">·</span>{' '}
              <AnimatedNumber value={p.likes} /> Likes
            </p>
          </div>
        ))}
      </div>

      {/* Top Performing Content Spotlight */}
      {topContent && (
        <div className="rounded-2xl border border-[#121311] bg-[#FACC15] p-3.5 text-[#121311]">
          <div className="flex items-center gap-1.5 text-[11px] font-bold">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Konten Paling Banyak Dilihat</span>
          </div>
          <p className="mt-1.5 font-display text-sm font-bold leading-snug">
            {topContent.title}
          </p>
          <div className="mt-2 flex items-center gap-3 text-[11px] font-semibold">
            <span>{topContent.platform}</span>
            <span aria-hidden="true">·</span>
            <span>
              <AnimatedNumber value={topContent.metrics.views} /> views
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <AnimatedNumber value={topContent.metrics.likes} /> likes
            </span>
          </div>
        </div>
      )}

      {/* Tracked Content List */}
      <div className="rounded-2xl border border-[#EAECE6] bg-white p-3">
        <p className="mb-2 text-xs font-bold text-[#121311]">
          Pantauan Konten Tayang
        </p>
        <div className="space-y-2">
          {publishedOrTracked.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 border-b border-[#EAECE6] pb-2 last:border-b-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-[#121311]">
                  {item.title}
                </p>
                <p className="text-[10px] text-[#5C6058]">
                  {item.platform} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">
                    {item.metrics.views.toLocaleString('id-ID')}
                  </span>{' '}
                  views
                </p>
              </div>
              {interactive && onSelectForMetrics && (
                <button
                  type="button"
                  onClick={() => onSelectForMetrics(item.id)}
                  className="shrink-0 rounded-lg border border-[#EAECE6] bg-[#EAECE6] px-2 py-1 text-[10px] font-semibold text-[#121311] hover:border-[#121311]"
                >
                  Ubah
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LaporanScreen({
  items,
  interactive,
  onOpenMetricModal,
}: Pick<ScreenProps, 'items' | 'interactive'> & {
  onOpenMetricModal?: () => void;
}) {
  const totals = useMemo(() => {
    return items.reduce(
      (acc, cur) => ({
        views: acc.views + cur.metrics.views,
        likes: acc.likes + cur.metrics.likes,
        comments: acc.comments + cur.metrics.comments,
        shares: acc.shares + cur.metrics.shares,
      }),
      { views: 0, likes: 0, comments: 0, shares: 0 }
    );
  }, [items]);

  const weeklyData = useMemo(() => {
    const buckets: WeekBucket[] = ['M1', 'M2', 'M3', 'M4'];
    const sums = buckets.map((week) => ({
      week,
      views: items
        .filter((i) => i.weekBucket === week)
        .reduce((acc, cur) => acc + cur.metrics.views, 0),
    }));
    const maxViews = Math.max(...sums.map((s) => s.views), 1);
    return sums.map((s) => ({
      ...s,
      pct: Math.max(14, Math.round((s.views / maxViews) * 100)),
      isPeak: s.week === 'M4' || s.views === maxViews,
    }));
  }, [items]);

  return (
    <div className="space-y-3">
      {/* Primary Metrics: Total Views & Total Likes */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-[#121311] bg-[#121311] p-3 text-white">
          <div className="flex items-center gap-1 text-[11px] font-medium text-white/75">
            <Eye className="h-3.5 w-3.5 text-[#FACC15]" />
            <span>Total Views</span>
          </div>
          <p className="mt-1 font-display text-xl font-bold text-white">
            <AnimatedNumber value={totals.views} />
          </p>
        </div>

        <div className="rounded-2xl border border-[#121311] bg-[#FACC15] p-3 text-[#121311]">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#121311]/80">
            <Heart className="h-3.5 w-3.5" />
            <span>Total Likes</span>
          </div>
          <p className="mt-1 font-display text-xl font-bold text-[#121311]">
            <AnimatedNumber value={totals.likes} />
          </p>
        </div>
      </div>

      {/* Secondary Metrics: Komentar & Share */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex items-center justify-between rounded-xl border border-[#EAECE6] bg-white px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5C6058]">
            <MessageSquare className="h-3.5 w-3.5 text-[#121311]" />
            Komentar
          </span>
          <span className="font-mono text-xs font-bold text-[#121311]">
            <AnimatedNumber value={totals.comments} />
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#EAECE6] bg-white px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5C6058]">
            <Share2 className="h-3.5 w-3.5 text-[#121311]" />
            Share
          </span>
          <span className="font-mono text-xs font-bold text-[#121311]">
            <AnimatedNumber value={totals.shares} />
          </span>
        </div>
      </div>

      {/* Weekly Views Bar Chart (M1 - M4) */}
      <div className="rounded-2xl border border-[#EAECE6] bg-white p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-[#121311]">Views per Minggu</p>
          <span className="text-[10px] font-medium text-[#5C6058]">
            M4 disorot
          </span>
        </div>

        <div className="mt-4 grid h-28 grid-cols-4 items-end gap-2.5 px-1">
          {weeklyData.map((bar) => {
            const highlight = bar.week === 'M4';
            return (
              <div
                key={bar.week}
                className="flex h-full flex-col items-center justify-end gap-1.5"
              >
                <span className="font-mono text-[9px] font-semibold tabular-nums text-[#5C6058]">
                  {bar.views.toLocaleString('id-ID')}
                </span>
                <div className="flex h-16 w-full items-end">
                  <motion.div
                    initial={false}
                    animate={{ height: `${bar.pct}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full rounded-t-lg border ${
                      highlight
                        ? 'border-[#121311] bg-[#FACC15]'
                        : 'border-[#D5D9CE] bg-[#EAECE6]'
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-bold ${
                    highlight ? 'text-[#121311]' : 'text-[#5C6058]'
                  }`}
                >
                  {bar.week}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {interactive && onOpenMetricModal && (
        <button
          type="button"
          onClick={onOpenMetricModal}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#121311] bg-[#FACC15] px-3 py-2 text-xs font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
        >
          <PencilLine className="h-3.5 w-3.5" />
          Input / Perbarui Performa
        </button>
      )}
    </div>
  );
}

interface AddContentSheetProps {
  open: boolean;
  defaultDate: number;
  onClose: () => void;
  onSubmit: (item: Omit<ContentItem, 'id' | 'metrics'>) => void;
}

export function AddContentSheet({
  open,
  defaultDate,
  onClose,
  onSubmit,
}: AddContentSheetProps) {
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [platform, setPlatform] = useState<ContentPlatform>('Instagram');
  const [dayOfMonth, setDayOfMonth] = useState<number>(defaultDate);
  const [timeWib, setTimeWib] = useState('19:00 WIB');
  const [status, setStatus] = useState<ContentStatus>('To Do');
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (open) {
      setDayOfMonth(defaultDate);
      setError('');
    }
  }, [open, defaultDate]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Judul konten wajib diisi.');
      return;
    }
    onSubmit({
      title: title.trim(),
      caption:
        caption.trim() || 'Draft ide dan caption siap dikembangkan bersama tim.',
      platform,
      dayOfMonth,
      timeWib: timeWib.trim() || '19:00 WIB',
      status,
      weekBucket: 'M4',
    });
    setTitle('');
    setCaption('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tambah Konten Baru"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#121311]/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-t-3xl border-2 border-[#121311] bg-white p-5 shadow-xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-[#EAECE6] pb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#121311]">
              Tambah Jadwal & Ide Konten
            </h3>
            <p className="text-xs text-[#5C6058]">
              Simpan ide, caption, tanggal tayang, dan status awal.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EAECE6] text-[#121311] hover:bg-[#EAECE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="konten-title"
              className="block text-xs font-semibold text-[#121311]"
            >
              Judul Konten
            </label>
            <input
              id="konten-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              placeholder="Contoh: Reels Tips Editing Cepat"
              className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
            />
            {error && (
              <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="konten-caption"
              className="block text-xs font-semibold text-[#121311]"
            >
              Ide / Caption
            </label>
            <textarea
              id="konten-caption"
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Tulis poin ide atau draft caption..."
              className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="konten-platform"
                className="block text-xs font-semibold text-[#121311]"
              >
                Platform
              </label>
              <select
                id="konten-platform"
                value={platform}
                onChange={(e) =>
                  setPlatform(e.target.value as ContentPlatform)
                }
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
              >
                <option value="Instagram">Instagram</option>
                <option value="TikTok">TikTok</option>
                <option value="YouTube Shorts">YouTube Shorts</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="konten-status"
                className="block text-xs font-semibold text-[#121311]"
              >
                Status
              </label>
              <select
                id="konten-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ContentStatus)}
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Published">Published</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="konten-date"
                className="block text-xs font-semibold text-[#121311]"
              >
                Tanggal (Desember)
              </label>
              <select
                id="konten-date"
                value={dayOfMonth}
                onChange={(e) => setDayOfMonth(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
              >
                {CALENDAR_DAYS.map((d) => (
                  <option key={d.date} value={d.date}>
                    {d.dayName}, {d.date} Des
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="konten-time"
                className="block text-xs font-semibold text-[#121311]"
              >
                Jam Tayang
              </label>
              <input
                id="konten-time"
                type="text"
                value={timeWib}
                onChange={(e) => setTimeWib(e.target.value)}
                placeholder="19:00 WIB"
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#D5D9CE] px-4 py-2 text-xs font-semibold text-[#121311] hover:bg-[#EAECE6]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#121311] bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#121311] transition-transform active:scale-95"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Simpan Konten
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

interface UpdateMetricsSheetProps {
  open: boolean;
  items: ContentItem[];
  initialItemId?: string;
  onClose: () => void;
  onSave: (
    id: string,
    metrics: { views: number; likes: number; comments: number; shares: number },
    weekBucket: WeekBucket
  ) => void;
}

export function UpdateMetricsSheet({
  open,
  items,
  initialItemId,
  onClose,
  onSave,
}: UpdateMetricsSheetProps) {
  const defaultItem =
    items.find((i) => i.id === initialItemId) ??
    items.find((i) => i.status === 'Published') ??
    items[0];

  const [selectedId, setSelectedId] = useState(defaultItem?.id ?? '');
  const [views, setViews] = useState(defaultItem?.metrics.views ?? 0);
  const [likes, setLikes] = useState(defaultItem?.metrics.likes ?? 0);
  const [comments, setComments] = useState(defaultItem?.metrics.comments ?? 0);
  const [shares, setShares] = useState(defaultItem?.metrics.shares ?? 0);
  const [weekBucket, setWeekBucket] = useState<WeekBucket>(
    defaultItem?.weekBucket ?? 'M4'
  );

  React.useEffect(() => {
    if (open) {
      const target =
        items.find((i) => i.id === initialItemId) ??
        items.find((i) => i.status === 'Published') ??
        items[0];
      if (target) {
        setSelectedId(target.id);
        setViews(target.metrics.views);
        setLikes(target.metrics.likes);
        setComments(target.metrics.comments);
        setShares(target.metrics.shares);
        setWeekBucket(target.weekBucket);
      }
    }
  }, [open, initialItemId, items]);

  if (!open || items.length === 0) return null;

  const handleSelectItem = (id: string) => {
    setSelectedId(id);
    const found = items.find((i) => i.id === id);
    if (found) {
      setViews(found.metrics.views);
      setLikes(found.metrics.likes);
      setComments(found.metrics.comments);
      setShares(found.metrics.shares);
      setWeekBucket(found.weekBucket);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      selectedId,
      {
        views: Math.max(0, Number(views) || 0),
        likes: Math.max(0, Number(likes) || 0),
        comments: Math.max(0, Number(comments) || 0),
        shares: Math.max(0, Number(shares) || 0),
      },
      weekBucket
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Input Data Performa"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#121311]/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-t-3xl border-2 border-[#121311] bg-white p-5 shadow-xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-[#EAECE6] pb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#121311]">
              Input Data Performa Konten
            </h3>
            <p className="text-xs text-[#5C6058]">
              Perbarui views, likes, komentar, dan share untuk memperbarui grafik.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form performa"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EAECE6] text-[#121311] hover:bg-[#EAECE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="metric-item"
              className="block text-xs font-semibold text-[#121311]"
            >
              Pilih Konten
            </label>
            <select
              id="metric-item"
              value={selectedId}
              onChange={(e) => handleSelectItem(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 text-sm text-[#121311] focus:border-[#121311] focus:outline-none"
            >
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} ({item.platform})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="metric-views"
                className="block text-xs font-semibold text-[#121311]"
              >
                Views
              </label>
              <input
                id="metric-views"
                type="number"
                min={0}
                value={views}
                onChange={(e) => setViews(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 font-mono text-sm text-[#121311] tabular-nums focus:border-[#121311] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="metric-likes"
                className="block text-xs font-semibold text-[#121311]"
              >
                Likes
              </label>
              <input
                id="metric-likes"
                type="number"
                min={0}
                value={likes}
                onChange={(e) => setLikes(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 font-mono text-sm text-[#121311] tabular-nums focus:border-[#121311] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="metric-comments"
                className="block text-xs font-semibold text-[#121311]"
              >
                Komentar
              </label>
              <input
                id="metric-comments"
                type="number"
                min={0}
                value={comments}
                onChange={(e) => setComments(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 font-mono text-sm text-[#121311] tabular-nums focus:border-[#121311] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="metric-shares"
                className="block text-xs font-semibold text-[#121311]"
              >
                Share
              </label>
              <input
                id="metric-shares"
                type="number"
                min={0}
                value={shares}
                onChange={(e) => setShares(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#D5D9CE] bg-[#FCFCFA] px-3 py-2 font-mono text-sm text-[#121311] tabular-nums focus:border-[#121311] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#121311]">
              Minggu Evaluasi
            </label>
            <div className="mt-1 grid grid-cols-4 gap-2">
              {(['M1', 'M2', 'M3', 'M4'] as WeekBucket[]).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeekBucket(w)}
                  className={`rounded-xl border py-1.5 font-mono text-xs font-bold transition-colors ${
                    weekBucket === w
                      ? 'border-[#121311] bg-[#FACC15] text-[#121311]'
                      : 'border-[#EAECE6] bg-[#FCFCFA] text-[#5C6058] hover:border-[#121311]/40'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#D5D9CE] px-4 py-2 text-xs font-semibold text-[#121311] hover:bg-[#EAECE6]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#121311] bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#121311] transition-transform active:scale-95"
            >
              <Clock3 className="h-3.5 w-3.5" />
              Perbarui Laporan
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
