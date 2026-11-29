// 상세 검색 조건 (제목 / 저자명 / 출판사)
export type SearchTarget = 'title' | 'person' | 'publisher';

export interface BookSearchParams {
  query: string;
  target?: SearchTarget;
  page?: number;
  size?: number;
}

export interface Book {
  title: string;
  contents: string;
  url: string;
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  sale_price: number;
  thumbnail: string;
  status: string;
}

export interface BookSearchMeta {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
}

export interface BookSearchResponse {
  meta: BookSearchMeta;
  documents: Book[];
}

// 화면(BookListItem)에서 쓰는 책 데이터
export interface BookItemData {
  id: string;
  title: string;
  author: string;
  price: number;
  salePrice: number | null;
  description: string;
  thumbnail: string;
  url: string;
  isLiked: boolean;
}
