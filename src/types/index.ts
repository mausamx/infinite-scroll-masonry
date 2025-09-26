export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  description: string;
  aspectRatio: number;
  height: number;
  width: number;
  createdAt: string;
  tags: string[];
  generation_id?: string;
}

export interface ApiResponse {
  items: MediaItem[];
  hasMore: boolean;
  nextOffset: number;
  total: number;
}

export interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}
