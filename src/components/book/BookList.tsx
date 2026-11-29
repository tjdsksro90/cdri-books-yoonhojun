import { memo } from 'react';
import BookListItem from '@/components/book/BookListItem';
import type { BookItemData } from '@/types/book';

interface BookListProps {
  books: BookItemData[];
}

function BookList({ books }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </ul>
  );
}

export default memo(BookList);
