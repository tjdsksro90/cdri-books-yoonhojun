import type { Book, BookItemData } from '@/types/book';

// 카카오 API 응답(Book)을 화면에서 쓰는 형태(BookItemData)로 변환
export function toBookItem(book: Book): BookItemData {
  return {
    // isbn은 "10자리 13자리" 형태이고 빈 값일 수 있어서 url과 함께 사용
    id: `${book.isbn}-${book.url}`,
    title: book.title?.trim() || '제목 정보 없음',
    author: book.authors?.filter((author) => author?.trim()).join(', ') || '저자 정보 없음',
    price: typeof book.price === 'number' && Number.isFinite(book.price) && book.price >= 0 ? book.price : null,
    // 할인가가 없으면 -1 또는 0으로 내려옴
    salePrice: Number.isFinite(book.sale_price) && book.sale_price > 0 ? book.sale_price : null,
    description: book.contents?.trim() || '등록된 책 소개가 없습니다.',
    thumbnail: book.thumbnail,
    url: book.url,
  };
}
