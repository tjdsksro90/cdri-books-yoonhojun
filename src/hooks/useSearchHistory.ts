import { useEffect, useState } from 'react';

const STORAGE_KEY = 'book-search-history';
const MAX_HISTORY = 8;

function readHistory(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : [];

    // 저장된 값이 깨져 있을 수 있어서 문자열 배열인지 확인
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

// 검색 기록 (최신순, 최대 8개, localStorage에 저장해서 브라우저를 다시 켜도 유지)
export function useSearchHistory() {
  const [history, setHistory] = useState<string[]>(readHistory);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // 시크릿 모드 등 저장이 막힌 환경에서는 저장만 생략
    }
  }, [history]);

  const addHistory = (keyword: string) => {
    // 같은 검색어는 지우고 맨 앞에 추가, 8개가 넘으면 오래된 것부터 삭제
    setHistory((prev) => [keyword, ...prev.filter((item) => item !== keyword)].slice(0, MAX_HISTORY));
  };

  const removeHistory = (keyword: string) => {
    setHistory((prev) => prev.filter((item) => item !== keyword));
  };

  return { history, addHistory, removeHistory };
}
