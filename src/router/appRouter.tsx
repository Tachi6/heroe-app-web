import { createHashRouter, Navigate } from 'react-router';

import { HeroPage } from '@/heroes/pages/hero/HeroPage';
import { HomePage } from '@/heroes/pages/home/HomePage';
// import { SearchPage } from '@/heroes/pages/search/SearchPage';
import { AdminPage } from '@/admin/pages/AdminPage';
import { HeroesLayout } from '@/heroes/layouts/HeroesLayout';
import { AdminLayout } from '@/admin/layouts/AdminLayout';
import { lazy } from 'react';

// Carga perezosa, se carga cuando lo necesito
const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage'));

// export const appRouter = createBrowserRouter([
export const appRouter = createHashRouter([
  {
    path: '/',
    element: <HeroesLayout />,
    children: [
      // En rutas hijas no se coloca el / inicial, porque ya lo da el padre
      {
        // path: '', no se pone que es la ruta path, se pone que es la ruta index para la /
        index: true,
        element: <HomePage />,
        // Component: <HomePage />, tambien deberia funcionar por retrocompatibilidad, pero se ha de usar ahora element
      },
      {
        path: 'heroes/:idSlug',
        element: <HeroPage />,
      },
      {
        path: 'search',
        element: <SearchPage />,
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <AdminPage />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" />,
  },
]);
