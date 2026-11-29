import EmptyState from '../components/common/EmptyState'
import ResultCount from '../components/common/ResultCount'
import SearchBox from '../components/search/SearchBox'

function SearchPage() {
  return (
    <section>
      <h1 className="text-title2 text-text-title">도서 검색</h1>

      <div className="mt-7">
        <SearchBox />
      </div>

      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={0} />
      </div>

      <div className="mt-20 md:mt-30">
        <EmptyState message="검색된 결과가 없습니다." />
      </div>
    </section>
  )
}

export default SearchPage
