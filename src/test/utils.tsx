import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import WishlistProvider from '@/contexts/WishlistProvider';

// 앱에서 쓰는 Provider(React Query, 찜 목록)를 감싸서 렌더링
// 테스트마다 새 QueryClient를 만들어 캐시가 테스트끼리 섞이지 않게
export function renderWithProviders(ui: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <WishlistProvider>{ui}</WishlistProvider>
    </QueryClientProvider>,
  );
}
