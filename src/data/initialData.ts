import { ContentItem, TargetAudience, TeamMember } from '../types/kontenly';

export const CALENDAR_DAYS = [
  { dayName: 'Sen', date: 11 },
  { dayName: 'Sel', date: 12 },
  { dayName: 'Rab', date: 13 },
  { dayName: 'Kam', date: 14 },
  { dayName: 'Jum', date: 15 },
  { dayName: 'Sab', date: 16 },
  { dayName: 'Min', date: 17 },
];

export const INITIAL_CONTENT_ITEMS: ContentItem[] = [
  // 6 Published items (total views = 17,310, total likes = 1,532)
  {
    id: 'cnt-1',
    title: '5 Kebiasaan Pagi Kreator Konsisten',
    caption: 'Mulai hari tanpa bingung cari topik. Simpan checklist 15 menit riset ide sebelum buka kamera.',
    platform: 'Instagram',
    dayOfMonth: 11,
    timeWib: '09:00 WIB',
    status: 'Published',
    weekBucket: 'M1',
    metrics: { views: 2450, likes: 210, comments: 34, shares: 19 },
  },
  {
    id: 'cnt-2',
    title: 'Behind The Scene Setup Konten Minimalis',
    caption: 'Cukup lampu ring dan mikrofon clip-on, audio jernih bikin penonton betah sampai akhir.',
    platform: 'TikTok',
    dayOfMonth: 11,
    timeWib: '18:30 WIB',
    status: 'Published',
    weekBucket: 'M2',
    metrics: { views: 3180, likes: 275, comments: 42, shares: 28 },
  },
  {
    id: 'cnt-3',
    title: 'Template Hook 3 Detik Pertama',
    caption: 'Gunakan kalimat pembuka yang langsung menyentuh masalah audiens agar retention naik.',
    platform: 'Instagram',
    dayOfMonth: 12,
    timeWib: '12:00 WIB',
    status: 'Published',
    weekBucket: 'M2',
    metrics: { views: 1420, likes: 118, comments: 18, shares: 11 },
  },
  {
    id: 'cnt-4',
    title: 'Alur Kerja Tim Konten 3 Orang',
    caption: 'Pembagian tugas riset, produksi, dan evaluasi supaya tidak ada jadwal yang terlewat.',
    platform: 'TikTok',
    dayOfMonth: 12,
    timeWib: '19:30 WIB',
    status: 'Published',
    weekBucket: 'M3',
    metrics: { views: 3610, likes: 312, comments: 51, shares: 37 },
  },
  {
    id: 'cnt-5',
    title: 'Cara Ubah 1 Video Jadi 4 Konten',
    caption: 'Teknik repurpose konten: potong video panjang menjadi Reels, TikTok, dan carousel ringkas.',
    platform: 'TikTok',
    dayOfMonth: 13,
    timeWib: '17:00 WIB',
    status: 'Published',
    weekBucket: 'M4',
    metrics: { views: 4210, likes: 389, comments: 68, shares: 54 },
  },
  {
    id: 'cnt-6',
    title: 'Checklist Sebelum Tekan Publish',
    caption: 'Pastikan rasio gambar pas, takarir terbaca jelas, dan CTA mengundang diskusi di komentar.',
    platform: 'Instagram',
    dayOfMonth: 13,
    timeWib: '20:00 WIB',
    status: 'Published',
    weekBucket: 'M4',
    metrics: { views: 2440, likes: 228, comments: 39, shares: 31 },
  },

  // 4 In Progress items
  {
    id: 'cnt-7',
    title: 'Carousel Tips Produktivitas',
    caption: '6 slide ringkas mengatur waktu produksi konten di sela kesibukan kuliah dan kerja.',
    platform: 'Instagram',
    dayOfMonth: 15,
    timeWib: '19:00 WIB',
    status: 'In Progress',
    weekBucket: 'M4',
    isNearestSchedule: true,
    metrics: { views: 0, likes: 0, comments: 0, shares: 0 },
  },
  {
    id: 'cnt-8',
    title: 'Video Q&A Pengikut',
    caption: 'Menjawab 5 pertanyaan paling sering muncul soal konsistensi upload di jam sibuk.',
    platform: 'TikTok',
    dayOfMonth: 14,
    timeWib: '12:00 WIB',
    status: 'In Progress',
    weekBucket: 'M4',
    metrics: { views: 0, likes: 0, comments: 0, shares: 0 },
  },
  {
    id: 'cnt-9',
    title: 'Infografis Jam Tayang Terbaik',
    caption: 'Perbandingan jam aktif audiens pagi, siang, dan malam berdasarkan evaluasi bulanan.',
    platform: 'Instagram',
    dayOfMonth: 15,
    timeWib: '13:00 WIB',
    status: 'In Progress',
    weekBucket: 'M4',
    metrics: { views: 0, likes: 0, comments: 0, shares: 0 },
  },
  {
    id: 'cnt-10',
    title: 'Review Aplikasi Editing Harian',
    caption: 'Perbandingan fitur potong cepat dan subtitle otomatis untuk konten berdurasi di bawah 60 detik.',
    platform: 'TikTok',
    dayOfMonth: 16,
    timeWib: '16:00 WIB',
    status: 'In Progress',
    weekBucket: 'M4',
    metrics: { views: 0, likes: 0, comments: 0, shares: 0 },
  },

  // 2 To Do items
  {
    id: 'cnt-11',
    title: 'Storytelling Perjalanan Brand UMKM',
    caption: 'Cerita di balik kemasan baru dan proses kurasi bahan baku lokal bersama tim produksi.',
    platform: 'Instagram',
    dayOfMonth: 16,
    timeWib: '19:30 WIB',
    status: 'To Do',
    weekBucket: 'M4',
    metrics: { views: 0, likes: 0, comments: 0, shares: 0 },
  },
  {
    id: 'cnt-12',
    title: 'Rekap Insight Konten Akhir Bulan',
    caption: 'Merangkum 3 topik dengan interaksi tertinggi untuk rencana kalender bulan depan.',
    platform: 'Instagram',
    dayOfMonth: 17,
    timeWib: '10:00 WIB',
    status: 'To Do',
    weekBucket: 'M4',
    metrics: { views: 0, likes: 0, comments: 0, shares: 0 },
  },
];

export const PROBLEMS_SOLVED = [
  {
    title: 'Jadwal tidak teratur & sering terlewat',
    description:
      'Tanggal unggah tersebar di spreadsheet dan obrolan grup sehingga tim sering lupa tenggat tayang.',
  },
  {
    title: 'Ide & caption tercecer di banyak tempat',
    description:
      'Draft takarir tersimpan di catatan pribadi atau WhatsApp sehingga sulit dicari ulang saat akan diproduksi.',
  },
  {
    title: 'Status pengerjaan sulit dipantau',
    description:
      'Tidak ada kejelasan mana konten yang masih tahap ide, sedang diedit, atau sudah siap tayang.',
  },
  {
    title: 'Metrik performa tidak terdokumentasi terpusat',
    description:
      'Angka views, likes, komentar, dan share dicatat manual terpisah sehingga tren mingguan sulit dibaca.',
  },
  {
    title: 'Evaluasi performa memakan waktu lama',
    description:
      'Menyusun laporan akhir pekan atau akhir bulan butuh menyalin ulang data dari berbagai berkas.',
  },
];

export const TARGET_USERS: TargetAudience[] = [
  {
    label: 'Social Media Officer',
    description: 'Mengelola kalender editorial multi-platform dan laporan rutin bulanan.',
  },
  {
    label: 'Content Creator',
    description: 'Menjaga konsistensi ide, draft caption, hingga evaluasi konten viral.',
  },
  {
    label: 'Admin Media Sosial',
    description: 'Memastikan seluruh jadwal unggahan harian berjalan tepat waktu.',
  },
  {
    label: 'Tim Humas dan Komunikasi Digital',
    description: 'Menyelaraskan rilis informasi publik dan pantauan keterlibatan audiens.',
  },
  {
    label: 'Tim Media Sosial Organisasi atau UMKM',
    description: 'Merapikan alur produksi tim kecil tanpa perlu alat yang rumit.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Rencanakan',
    description: 'Tulis Ide Konten dan tentukan jadwal unggahnya berdasarkan tanggal, jam, dan platform.',
  },
  {
    step: '02',
    title: 'Publikasikan',
    description: 'Ikuti Jadwal harian di kalender dan ubah status konten dari To Do hingga Published.',
  },
  {
    step: '03',
    title: 'Evaluasi',
    description: 'Input data performa views, likes, komentar, dan share lalu lihat laporannya dalam grafik.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Sahla Aulia Panatagama', role: 'Project Director', initials: 'SA' },
  { name: 'Pricilla Andita Nesya', role: 'UI/UX Designer', initials: 'PA' },
  { name: 'Raisa Fahira', role: 'Front-end Developer', initials: 'RF' },
  { name: 'Gadis Dwin Islami', role: 'Front-end Developer', initials: 'GD' },
  { name: 'Aisya Aulia Hermawan', role: 'Content Writer', initials: 'AA' },
  { name: 'Moza Qorisu', role: 'QA & Documentation', initials: 'MQ' },
];

export const CONTACT_INFO = {
  email: 'kontenly.team@gmail.com',
  instagram: 'kontenly.app',
  customerService: '08123456789',
};
