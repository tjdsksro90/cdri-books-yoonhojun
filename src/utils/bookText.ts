export function getDisplayTitle(title?: string | null) {
  return title?.trim() || '제목 정보 없음';
}

export function getDisplayAuthor(author?: string | null) {
  return author?.trim() || '저자 정보 없음';
}

export function getDisplayDescription(description?: string | null) {
  return description?.trim() || '등록된 책 소개가 없습니다.';
}

export function formatPrice(price: number | null) {
  return typeof price === 'number' && Number.isFinite(price) && price >= 0
    ? `${price.toLocaleString()}원`
    : '가격 정보 없음';
}
