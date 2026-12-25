import type { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';
import PageShell from './layout/PageShell';

interface StatusMessageProps {
  title: string;
  children?: ReactNode;
}

/** Full-page state: not found, failed to load, and so on. */
export default function StatusMessage({ title, children }: StatusMessageProps) {
  return (
    <PageShell>
      <Header />
      <main className="flex-1 flex items-center justify-center section-spacing">
        <div className="text-center">
          <h1 className="text-muted text-lg font-medium">{title}</h1>
          <div className="mt-6 flex justify-center gap-3">{children}</div>
        </div>
      </main>
      <Footer />
    </PageShell>
  );
}
