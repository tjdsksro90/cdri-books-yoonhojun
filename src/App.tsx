import { Route, Routes } from 'react-router';
import Layout from '@/components/layout/Layout';
import SearchPage from '@/pages/SearchPage';
import WishlistPage from '@/pages/WishlistPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<SearchPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
      </Route>
    </Routes>
  );
}

export default App;
