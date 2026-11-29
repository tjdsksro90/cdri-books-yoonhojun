import { describe, expect, it } from 'vitest';
import type { Book } from '@/types/book';
import { toBookItem } from '@/utils/toBookItem';

const book: Book = {
  title: '1Q84',
  contents: '책 소개',
  url: 'https://search.daum.net/book',
  isbn: '8954608647 9788954608640',
  datetime: '2009-08-25T00:00:00.000+09:00',
  authors: ['무라카미 하루키', '양윤옥'],
  publisher: '문학동네',
  translators: [],
  price: 14800,
  sale_price: 13320,
  thumbnail: 'https://search1.kakaocdn.net/thumb.jpg',
  status: '정상판매',
};

describe('toBookItem', () => {
  it('API 응답을 화면에서 쓰는 형태로 바꾼다', () => {
    expect(toBookItem(book)).toEqual({
      id: '8954608647 9788954608640-https://search.daum.net/book',
      title: '1Q84',
      author: '무라카미 하루키, 양윤옥',
      price: 14800,
      salePrice: 13320,
      description: '책 소개',
      thumbnail: 'https://search1.kakaocdn.net/thumb.jpg',
      url: 'https://search.daum.net/book',
      isLiked: false,
    });
  });

  it('할인가가 -1이면 salePrice를 null로 바꾼다', () => {
    expect(toBookItem({ ...book, sale_price: -1 }).salePrice).toBeNull();
  });
});
