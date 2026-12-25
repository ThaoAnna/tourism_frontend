import { Navigate, type RouteObject } from 'react-router';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import RouteError from '../pages/RouteError';
import RootLayout from './RootLayout';

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <div className="min-h-screen bg-sand" />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'tour/:id',
        lazy: async () => ({ Component: (await import('../pages/TourDetail')).default }),
      },
      { path: 'booking', element: <Navigate to="/" replace /> },
      {
        path: 'booking/:tourId',
        lazy: async () => ({ Component: (await import('../pages/BookingPage')).default }),
      },
      {
        path: 'login',
        lazy: async () => ({ Component: (await import('../pages/LoginForm')).default }),
      },
      {
        path: 'register',
        lazy: async () => ({ Component: (await import('../pages/RegisterForm')).default }),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
];
