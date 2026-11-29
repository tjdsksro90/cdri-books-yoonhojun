import type { ReactNode, Ref } from 'react';
import type { BookItemData } from '@/types/book';

export interface BookItemViewProps {
  book: BookItemData;
  title: string;
  author: string;
  isLiked: boolean;
  onToggleLike: () => void;
  toggleButton: ReactNode;
  thumbnailRef: Ref<HTMLDivElement>;
  headingRef: Ref<HTMLDivElement>;
  fadeInClassName: string;
}
