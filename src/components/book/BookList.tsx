import BookListItem, { type BookItemData } from '@/components/book/BookListItem'

interface BookListProps {
  books: BookItemData[]
}

function BookList({ books }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </ul>
  )
}

export default BookList
