import type { BookItemData } from '../components/book/BookListItem'

// API 연동 전 퍼블리싱 확인용 더미 데이터
export const DUMMY_BOOKS: BookItemData[] = [
  {
    id: '1',
    title: '더미 도서 제목 1',
    author: '더미 저자 1',
    price: 16000,
    salePrice: 13500,
    description:
      '더미 데이터 책 소개입니다. 더미 데이터 책 소개입니다. 더미 데이터 책 소개입니다. 더미 데이터 책 소개입니다. 더미 데이터 책 소개입니다.',
    thumbnail: '',
    url: 'https://search.daum.net',
    isLiked: true,
  },
  {
    id: '2',
    title: '더미 도서 제목이 조금 긴 경우를 확인하기 위한 데이터 2',
    author: '더미 저자 2',
    price: 13300,
    salePrice: null,
    description: '더미 데이터 책 소개입니다. 할인가가 없는 경우입니다.',
    thumbnail: '',
    url: 'https://search.daum.net',
    isLiked: false,
  },
  {
    id: '3',
    title: '더미 도서 제목 3',
    author: '더미 저자 3',
    price: 12400,
    salePrice: 11160,
    description: '더미 데이터 책 소개입니다.',
    thumbnail: '',
    url: 'https://search.daum.net',
    isLiked: false,
  },
]
