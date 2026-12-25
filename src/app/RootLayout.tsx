import { Outlet, ScrollRestoration } from 'react-router';

export default function RootLayout() {
  return (
    <>
      {/* Also scrolls to #hash targets, so nav links work from every page. */}
      <ScrollRestoration />
      <Outlet />
    </>
  );
}
