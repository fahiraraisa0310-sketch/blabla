import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckSquare,
  Instagram,
  Layers,
  Mail,
  Phone,
  Play,
  Tv,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CONTACT_INFO,
  HOW_IT_WORKS_STEPS,
  PROBLEMS_SOLVED,
  TARGET_USERS,
  TEAM_MEMBERS,
} from '../data/initialData';
import { AppTab, ContentItem } from '../types/kontenly';
import {
  HomeScreen,
  KalenderScreen,
  KontenScreen,
  LaporanScreen,
  MonitorScreen,
} from './InteractiveAppScreens';
import { PhoneFrame } from './PhoneFrame';

interface LandingPageProps {
  items: ContentItem[];
  onLaunchApp: (tab?: AppTab) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LandingPage({ items, onLaunchApp }: LandingPageProps) {
  const [heroTab, setHeroTab] = useState<AppTab>('home');
  const [heroDate, setHeroDate] = useState<number>(14);
  const [calendarPreviewDate, setCalendarPreviewDate] = useState<number>(14);

  return (
    <div className="min-h-screen bg-[#FCFCFA] text-[#121311]">
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-[#EAECE6] bg-[#FCFCFA]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="font-display text-xl font-extrabold tracking-tight text-[#121311] whitespace-nowrap shrink-0"
          >
            Kontenly
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 text-sm font-medium text-[#5C6058] md:flex"
          >
            <a
              href="#masalah"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#121311] hover:underline hover:underline-offset-4"
            >
              Masalah
            </a>
            <a
              href="#fitur"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#121311] hover:underline hover:underline-offset-4"
            >
              Fitur
            </a>
            <a
              href="#cara-kerja"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#121311] hover:underline hover:underline-offset-4"
            >
              Cara Kerja
            </a>
            <a
              href="#tim"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#121311] hover:underline hover:underline-offset-4"
            >
              Tim
            </a>
            <a
              href="#kontak"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#121311] hover:underline hover:underline-offset-4"
            >
              Kontak
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onLaunchApp('home')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border-[1.5px] border-[#121311] bg-[#FACC15] px-4 py-2 text-sm font-bold text-[#121311] whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_-6px_rgba(18,19,17,0.3)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121311]"
            >
              <span>Coba Aplikasi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 1. HERO SECTION */}
        <section className="border-b border-[#EAECE6] bg-[#FCFCFA]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-semibold text-[#5C6058]">
                Kontenly <span aria-hidden="true">·</span> Smart Planning,
                Better Posting
              </p>

              <h1
                style={{ textWrap: 'balance' }}
                className="mt-4 font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-[#121311]"
              >
                Plan it, Post it, Track it.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#434640] sm:text-lg">
                Satu ruang kerja terstruktur untuk menyusun jadwal unggah,
                menyimpan ide &amp; caption, memantau progres produksi, hingga
                membaca laporan performa media sosial tim kamu.
              </p>

              <div className="mt-8 rounded-2xl border border-[#D5D9CE] bg-[#EAECE6]/55 p-5 sm:max-w-lg">
                <p className="text-sm font-semibold text-[#121311]">
                  Siap merapikan jadwal konten kamu?
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onLaunchApp('home')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[1.5px] border-[#121311] bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#121311] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(18,19,17,0.35)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121311]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Coba Aplikasi</span>
                  </button>

                  <a
                    href="#fitur"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D5D9CE] bg-white px-4 py-2.5 text-sm font-semibold text-[#121311] transition-colors duration-150 hover:border-[#121311]"
                  >
                    Lihat Fitur Utama
                  </a>
                </div>
              </div>

              {/* Concise Summary Metrics (No pill clutter) */}
              <div className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-[#EAECE6] pt-6">
                <div>
                  <p className="font-display text-2xl font-bold text-[#121311] tabular-nums">
                    5 Menu
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C6058]">
                    Terintegrasi dalam satu alur
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#121311] tabular-nums">
                    3 Status
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C6058]">
                    To Do, Progress, Published
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#121311] tabular-nums">
                    Real-time
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C6058]">
                    Grafik performa mingguan
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hero Phone Mockup: Dashboard Overview */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <PhoneFrame
                frameId="hero-preview"
                activeTab={heroTab}
                onTabChange={setHeroTab}
                screenTitle={
                  heroTab === 'home'
                    ? 'Dashboard Overview'
                    : heroTab === 'kalender'
                      ? 'Content Calendar'
                      : heroTab === 'konten'
                        ? 'Daftar Konten'
                        : heroTab === 'monitor'
                          ? 'Monitor Platform'
                          : 'Performance Report'
                }
                screenSubtitle="Pratinjau Interaktif"
                headerActionVariant="yellow"
                headerActionLabel="Buka aplikasi penuh"
                onHeaderActionClick={() => onLaunchApp(heroTab)}
                interactive
                heightClass="h-[560px]"
              >
                {heroTab === 'home' && (
                  <HomeScreen
                    items={items}
                    onNavigateTab={setHeroTab}
                    interactive
                  />
                )}
                {heroTab === 'kalender' && (
                  <KalenderScreen
                    items={items}
                    selectedDate={heroDate}
                    onSelectDate={setHeroDate}
                  />
                )}
                {heroTab === 'konten' && <KontenScreen items={items} />}
                {heroTab === 'monitor' && <MonitorScreen items={items} />}
                {heroTab === 'laporan' && <LaporanScreen items={items} />}
              </PhoneFrame>
            </motion.div>
          </div>
        </section>

        {/* 2. MASALAH YANG DISELESAIKAN & TARGET PENGGUNA */}
        <section
          id="masalah"
          className="border-b border-[#EAECE6] bg-[#EAECE6]/45 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold text-[#5C6058]">
                Latar Belakang Masalah
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121311] sm:text-4xl"
              >
                Berhenti mengelola konten dari Excel, grup WhatsApp, dan catatan
                terpisah
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#434640]">
                Alur kerja yang tersebar membuat tim kehilangan fokus dan sulit
                menjaga ritme unggahan setiap pekan.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* 5 Problem Cards */}
              <div className="space-y-3 lg:col-span-7">
                {PROBLEMS_SOLVED.map((problem, index) => (
                  <motion.div
                    key={problem.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.28,
                      delay: index * 0.05,
                      ease: EASE_OUT,
                    }}
                    className="flex gap-4 rounded-2xl border border-[#D5D9CE] bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#121311]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#121311] bg-[#FACC15] font-mono text-xs font-bold text-[#121311]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#121311]">
                        {problem.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5C6058]">
                        {problem.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Target Pengguna Panel */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: 0.1, ease: EASE_OUT }}
                className="flex flex-col justify-between rounded-3xl border border-[#121311] bg-[#121311] p-6 text-white lg:col-span-5 lg:p-8"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FACC15] text-[#121311]">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-white/70">
                        Dirancang Untuk
                      </p>
                      <h3 className="font-display text-xl font-bold text-white">
                        Target Pengguna Kontenly
                      </h3>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {TARGET_USERS.map((user, idx) => (
                      <li
                        key={user.label}
                        className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <p className="font-display text-sm font-bold text-[#FACC15]">
                          {String.fromCharCode(97 + idx)}. {user.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-white/75">
                          {user.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <button
                    type="button"
                    onClick={() => onLaunchApp('home')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2.5 text-sm font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <span>Coba Workspace Sekarang</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. TIGA FITUR UNGGULAN + MONITOR */}
        <section id="fitur" className="border-b border-[#EAECE6] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold text-[#5C6058]">
                Fitur Unggulan
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121311] sm:text-4xl"
              >
                Dirancang dari perencanaan jadwal hingga evaluasi angka
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#434640]">
                Setiap layar di Kontenly terhubung langsung: perubahan status di
                daftar konten otomatis memperbarui ringkasan dashboard dan
                laporan performa.
              </p>
            </motion.div>

            {/* Feature 1: Content Calendar */}
            <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#121311] bg-[#FACC15]">
                  <CalendarDays className="h-5 w-5 text-[#121311]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#121311] sm:text-3xl">
                  01. Content Calendar
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#434640]">
                  Susun jadwal unggah berdasarkan tanggal, waktu, dan platform.
                  Tanggal terjadwal ditandai warna kuning agar mudah dipindai,
                  sedangkan tanggal yang dipilih disorot hitam lengkap dengan
                  kartu agenda hari itu.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#434640]">
                  <li>
                    <span className="font-semibold text-[#121311]">
                      Penanda visual jelas:
                    </span>{' '}
                    Ketuk tanggal 11–17 langsung pada pratinjau untuk melihat
                    agenda berbeda.
                  </li>
                  <li>
                    <span className="font-semibold text-[#121311]">
                      Agenda spesifik per jam:
                    </span>{' '}
                    Platform dan jam tayang WIB tampil rapi dalam satu kartu.
                  </li>
                </ul>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onLaunchApp('kalender')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#121311] bg-white px-4 py-2 text-sm font-semibold text-[#121311] transition-colors hover:bg-[#FACC15]"
                  >
                    <span>Coba Layar Kalender</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: 0.06, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <PhoneFrame
                  frameId="feature-calendar"
                  activeTab="kalender"
                  screenTitle="Content Calendar"
                  screenSubtitle="Klik tanggal untuk cek agenda"
                  headerActionVariant="yellow"
                  headerActionIcon={<CalendarDays className="h-4 w-4" />}
                  headerActionLabel="Buka Kalender Penuh"
                  onHeaderActionClick={() => onLaunchApp('kalender')}
                  heightClass="h-[490px]"
                >
                  <KalenderScreen
                    items={items}
                    selectedDate={calendarPreviewDate}
                    onSelectDate={setCalendarPreviewDate}
                  />
                </PhoneFrame>
              </motion.div>
            </div>

            {/* Feature 2: Content Management */}
            <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
                className="order-2 lg:order-1 lg:col-span-6"
              >
                <PhoneFrame
                  frameId="feature-konten"
                  activeTab="konten"
                  screenTitle="Daftar Konten"
                  screenSubtitle="Ide, caption & progres"
                  headerActionVariant="sage"
                  headerActionIcon={<CheckSquare className="h-4 w-4" />}
                  headerActionLabel="Kelola Konten"
                  onHeaderActionClick={() => onLaunchApp('konten')}
                  heightClass="h-[510px]"
                >
                  <KontenScreen items={items.slice(0, 5)} />
                </PhoneFrame>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: 0.06, ease: EASE_OUT }}
                className="order-1 lg:order-2 lg:col-span-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#121311] bg-[#EAECE6]">
                  <Layers className="h-5 w-5 text-[#121311]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#121311] sm:text-3xl">
                  02. Content Management
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#434640]">
                  Simpan ide dan caption, lalu atur status{' '}
                  <strong className="font-semibold text-[#121311]">To Do</strong>
                  ,{' '}
                  <strong className="font-semibold text-[#121311]">
                    In Progress
                  </strong>
                  , dan{' '}
                  <strong className="font-semibold text-[#121311]">
                    Published
                  </strong>
                  . Tidak ada lagi draft takarir yang tertinggal di obrolan
                  grup.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#434640]">
                  <li>
                    <span className="font-semibold text-[#121311]">
                      Filter berdasarkan status:
                    </span>{' '}
                    Saring daftar untuk melihat konten yang siap tayang atau
                    masih dikerjakan.
                  </li>
                  <li>
                    <span className="font-semibold text-[#121311]">
                      Chip status interaktif:
                    </span>{' '}
                    Perbarui progres dalam satu ketukan dan lihat statistik
                    dashboard berubah otomatis.
                  </li>
                </ul>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onLaunchApp('konten')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#121311] bg-white px-4 py-2 text-sm font-semibold text-[#121311] transition-colors hover:bg-[#FACC15]"
                  >
                    <span>Coba Layar Konten</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Feature 3: Performance Report */}
            <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#121311] bg-[#FACC15]">
                  <BarChart3 className="h-5 w-5 text-[#121311]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#121311] sm:text-3xl">
                  03. Performance Report
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#434640]">
                  Catat views, likes, komentar, dan share, lalu lihat
                  perkembangannya dalam grafik batang{' '}
                  <strong className="font-semibold text-[#121311]">
                    Views per Minggu (M1–M4)
                  </strong>
                  . Evaluasi mingguan jadi jauh lebih cepat dan terukur.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#434640]">
                  <li>
                    <span className="font-semibold text-[#121311]">
                      Ringkasan langsung:
                    </span>{' '}
                    Pantau Total Views dan Total Likes dalam angka yang rapi dan
                    mudah dibaca.
                  </li>
                  <li>
                    <span className="font-semibold text-[#121311]">
                      Sorotan minggu aktif:
                    </span>{' '}
                    Batang M4 disorot kuning untuk membandingkan lonjakan
                    mingguan secara instan.
                  </li>
                </ul>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onLaunchApp('laporan')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#121311] bg-white px-4 py-2 text-sm font-semibold text-[#121311] transition-colors hover:bg-[#FACC15]"
                  >
                    <span>Coba Layar Laporan</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: 0.06, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <PhoneFrame
                  frameId="feature-laporan"
                  activeTab="laporan"
                  screenTitle="Performance Report"
                  screenSubtitle="Ringkasan capaian konten"
                  headerActionVariant="yellow"
                  headerActionIcon={<BarChart3 className="h-4 w-4" />}
                  headerActionLabel="Buka Laporan Penuh"
                  onHeaderActionClick={() => onLaunchApp('laporan')}
                  heightClass="h-[510px]"
                >
                  <LaporanScreen items={items} />
                </PhoneFrame>
              </motion.div>
            </div>

            {/* Supporting Section: Monitor Platform */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, ease: EASE_OUT }}
              className="mt-20 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#D5D9CE] bg-[#EAECE6]/55 p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#121311] bg-white">
                  <Tv className="h-5 w-5 text-[#121311]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#121311]">
                  Pendukung: Monitor Performa per Platform
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#434640]">
                  Bandingkan capaian Instagram dan TikTok secara berdampingan,
                  lalu temukan konten yang paling banyak dilihat untuk menjadi
                  referensi produksi pekan berikutnya.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onLaunchApp('monitor')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#121311] bg-[#FACC15] px-4 py-2 text-sm font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <span>Buka Tab Monitor</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <PhoneFrame
                  frameId="feature-monitor"
                  activeTab="monitor"
                  screenTitle="Monitor Platform"
                  screenSubtitle="Instagram & TikTok"
                  headerActionVariant="sage"
                  headerActionIcon={<Tv className="h-4 w-4" />}
                  headerActionLabel="Buka Monitor Penuh"
                  onHeaderActionClick={() => onLaunchApp('monitor')}
                  heightClass="h-[480px]"
                >
                  <MonitorScreen items={items} />
                </PhoneFrame>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. CARA KERJA DALAM 3 LANGKAH */}
        <section
          id="cara-kerja"
          className="border-b border-[#EAECE6] bg-[#FCFCFA] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold text-[#5C6058]">
                Cara Kerja Kontenly
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121311] sm:text-4xl"
              >
                Tiga langkah sederhana dari ide hingga evaluasi
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.06,
                    ease: EASE_OUT,
                  }}
                  className="flex flex-col justify-between rounded-3xl border border-[#D5D9CE] bg-white p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#121311]"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#121311] bg-[#FACC15] font-mono text-sm font-bold text-[#121311]">
                      {item.step}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#121311]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#434640]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. AJAKAN BERTINDAK (CTA) PENUTUP */}
        <section className="border-b border-[#EAECE6] bg-[#121311] py-16 text-white lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6"
          >
            <p className="text-xs font-semibold text-[#FACC15]">
              Smart Planning, Better Posting
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Siap merapikan jadwal konten kamu?
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/75">
              Buka simulasi interaktif Kontenly untuk mencoba kalender konten,
              mengubah status pengerjaan, dan melihat grafik laporan secara
              langsung.
            </p>
            <button
              type="button"
              onClick={() => onLaunchApp('home')}
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FACC15] px-7 py-3 text-base font-bold text-[#121311] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>Coba Aplikasi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </section>

        {/* 6. PROFIL TIM PENGEMBANGAN & KONTAK */}
        <section id="tim" className="bg-[#EAECE6]/45 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold text-[#5C6058]">
                Tim Pengembangan
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#121311]">
                Orang-orang di balik Kontenly
              </h2>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM_MEMBERS.map((member, idx) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.26,
                    delay: idx * 0.04,
                    ease: EASE_OUT,
                  }}
                  className="flex items-center gap-4 rounded-2xl border border-[#D5D9CE] bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#121311]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#121311] bg-[#FACC15] font-display text-sm font-bold text-[#121311]">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base font-bold text-[#121311]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5C6058]">
                      {member.role}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Card */}
            <div
              id="kontak"
              className="mt-14 rounded-3xl border border-[#D5D9CE] bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="text-xs font-semibold text-[#5C6058]">
                    Hubungi Kami
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#121311]">
                    Kontak Resmi Kontenly
                  </h3>
                  <p className="mt-2 text-sm text-[#5C6058]">
                    Punya pertanyaan seputar alur kerja atau kolaborasi? Tim kami
                    siap membantu.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-7">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-4 transition-colors hover:border-[#121311]"
                  >
                    <Mail className="h-4 w-4 text-[#121311]" />
                    <p className="mt-2 text-[11px] font-medium text-[#5C6058]">
                      Email
                    </p>
                    <p className="mt-0.5 break-all text-xs font-bold text-[#121311]">
                      {CONTACT_INFO.email}
                    </p>
                  </a>

                  <a
                    href={`https://instagram.com/${CONTACT_INFO.instagram}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-4 transition-colors hover:border-[#121311]"
                  >
                    <Instagram className="h-4 w-4 text-[#121311]" />
                    <p className="mt-2 text-[11px] font-medium text-[#5C6058]">
                      Instagram
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#121311]">
                      @{CONTACT_INFO.instagram}
                    </p>
                  </a>

                  <a
                    href={`tel:${CONTACT_INFO.customerService}`}
                    className="rounded-2xl border border-[#EAECE6] bg-[#FCFCFA] p-4 transition-colors hover:border-[#121311]"
                  >
                    <Phone className="h-4 w-4 text-[#121311]" />
                    <p className="mt-2 text-[11px] font-medium text-[#5C6058]">
                      Customer Service
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-[#121311] tabular-nums">
                      {CONTACT_INFO.customerService}
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#EAECE6] bg-[#FCFCFA] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#5C6058] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-[#121311]">
              Kontenly
            </span>
            <span aria-hidden="true">·</span>
            <span>Plan it, Post it, Track it.</span>
          </div>
          <p>© 2026 Kontenly. Smart Planning, Better Posting.</p>
        </div>
      </footer>
    </div>
  );
}
