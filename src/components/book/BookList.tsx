import { memo } from 'react';
import BookListItem from '@/components/book/BookListItem';
import type { BookItemData } from '@/types/book';

interface BookListProps {
  books: BookItemData[];
  onRemoveRequest?: (book: BookItemData) => void;
}

function BookList({ books, onRemoveRequest }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.id} book={book} onRemoveRequest={onRemoveRequest} />
      ))}
    </ul>
  );
}

export default memo(BookList);
