import BookList from '../components/book/BookList'
import EmptyState from '../components/common/EmptyState'
import ResultCount from '../components/common/ResultCount'
import SearchBox from '../components/search/SearchBox'
import { DUMMY_BOOKS } from '../data/dummyBooks'

function SearchPage() {
  const books = DUMMY_BOOKS

  return (
    <section>
      <h1 className="text-title2 text-text-title">도서 검색</h1>

      <div className="mt-7">
        <SearchBox />
      </div>

      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={books.length} />
      </div>

      {books.length > 0 ? (
        <div className="mt-9">
          <BookList books={books} />
        </div>
      ) : (
        <div className="mt-20 md:mt-30">
          <EmptyState message="검색된 결과가 없습니다." />
        </div>
      )}
    </section>
  )
}

export default SearchPage
