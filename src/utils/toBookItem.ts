import type { Book, BookItemData } from '@/types/book';

export function toBookItem(book: Book): BookItemData {
  return {
    id: `${book.isbn}-${book.url}`,
    title: book.title?.trim() || '제목 정보 없음',
    author: book.authors?.filter((author) => author?.trim()).join(', ') || '저자 정보 없음',
    price: typeof book.price === 'number' && Number.isFinite(book.price) && book.price >= 0 ? book.price : null,
    salePrice: Number.isFinite(book.sale_price) && book.sale_price > 0 ? book.sale_price : null,
    description: book.contents?.trim() || '등록된 책 소개가 없습니다.',
    thumbnail: book.thumbnail,
    url: book.url,
  };
}
