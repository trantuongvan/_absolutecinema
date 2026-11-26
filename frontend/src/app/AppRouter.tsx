import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { MovieDetailPage } from '@/pages/MovieDetailPage';
import { MoviesAndShowsPage } from '@/pages/MoviesAndShowsPage';
import { ShowDetailPage } from '@/pages/ShowDetailPage';
import { SubscriptionPage } from '@/pages/SubscriptionPage';
import { SupportPage } from '@/pages/SupportPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies-and-shows" element={<MoviesAndShowsPage />} />
          <Route path="/movies" element={<Navigate to="/movies/kantara" replace />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
          <Route path="/shows" element={<Navigate to="/shows/stranger-things" replace />} />
          <Route path="/shows/:id" element={<ShowDetailPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/subscriptions" element={<SubscriptionPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
