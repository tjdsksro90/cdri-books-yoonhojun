import type { Book, BookItemData } from '@/types/book';
import { getDisplayAuthor, getDisplayDescription, getDisplayTitle } from '@/utils/bookText';

export function toBookItem(book: Book): BookItemData {
  return {
    id: `${book.isbn}-${book.url}`,
    title: getDisplayTitle(book.title),
    author: getDisplayAuthor(book.authors?.filter((author) => author?.trim()).join(', ')),
    price: typeof book.price === 'number' && Number.isFinite(book.price) && book.price >= 0 ? book.price : null,
    salePrice: Number.isFinite(book.sale_price) && book.sale_price > 0 ? book.sale_price : null,
    description: getDisplayDescription(book.contents),
    thumbnail: book.thumbnail,
    url: book.url,
  };
}
