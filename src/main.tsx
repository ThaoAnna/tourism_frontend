import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import './index.css';
import { routes } from './app/routes';
import { createQueryClient } from './lib/queryClient';

async function startMocks() {
  if (import.meta.env.VITE_ENABLE_MOCKS !== 'true') return;
  const { worker } = await import('./mocks/browser');
  // quiet: MSW otherwise logs request bodies, which include typed passwords.
  await worker.start({ onUnhandledFrame: 'bypass', quiet: true });
}

function render() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={createQueryClient()}>
        <RouterProvider router={createBrowserRouter(routes)} />
      </QueryClientProvider>
    </StrictMode>
  );
}

// Render even if the mock worker fails: pages show their own error state.
startMocks()
  .catch((error: unknown) => console.error('Could not start the mock API', error))
  .finally(render);
