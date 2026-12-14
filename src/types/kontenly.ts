export type ContentStatus = 'To Do' | 'In Progress' | 'Published';

export type ContentPlatform = 'Instagram' | 'TikTok' | 'YouTube Shorts' | 'LinkedIn';

export type AppTab = 'home' | 'kalender' | 'konten' | 'monitor' | 'laporan';

export type WeekBucket = 'M1' | 'M2' | 'M3' | 'M4';

export interface ContentMetrics {
  views: number;
  likes: number;
  comments: number;
  shares: number;
}

export interface ContentItem {
  id: string;
  title: string;
  caption: string;
  platform: ContentPlatform;
  dayOfMonth: number; // 11 - 17 for the active weekly view, or 1 - 31
  timeWib: string; // e.g. "19:00 WIB"
  status: ContentStatus;
  weekBucket: WeekBucket;
  isNearestSchedule?: boolean;
  metrics: ContentMetrics;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

export interface TargetAudience {
  label: string;
  description: string;
}
