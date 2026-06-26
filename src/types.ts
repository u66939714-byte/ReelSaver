export interface QualityOption {
  id: string;
  label: string;
  badge: string;
  resolution: string;
  size: string;
  available: boolean;
  fps?: number;
  description?: string;
}

export interface DownloadResponse {
  success: boolean;
  videoUrl?: string;
  thumbnail?: string;
  title?: string;
  author?: string;
  likes?: string;
  comments?: string;
  isDemo?: boolean;
  error?: string;
  duration?: string;
  qualities?: QualityOption[];
  selectedQuality?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}
