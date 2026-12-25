import type { ReactNode } from "react";
import Header from "../../components/Header";
import Container from "../../components/layout/Container";
import PageShell from "../../components/layout/PageShell";
import RouteMap from "../tours/components/RouteMap";

/** Decorative: a route across the whole region the tours cover. */
const ROUTE = ["Paris", "Zurich", "Venice", "Rome", "Athens", "Santorini"];

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  /** Shown beside the form on large screens. */
  tagline: string;
  footer: ReactNode;
  children: ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  tagline,
  footer,
  children,
}: AuthLayoutProps) {
  return (
    <PageShell>
      <Header />

      <main className="group relative flex flex-1 flex-col overflow-hidden bg-navy text-white">
        <div className="lg:hidden">
          <RouteMap route={ROUTE} />
        </div>
        <div className="absolute inset-y-0 left-0 hidden w-3/5 items-center lg:flex">
          <RouteMap route={ROUTE} aspect={1.1} className="mask-r-from-88% mask-r-to-100%" />
        </div>

        {/* Keeps the tagline readable over the dots. */}
        <div className="absolute bottom-0 left-0 hidden h-2/5 w-1/2 bg-[radial-gradient(70%_100%_at_30%_100%,var(--color-navy)_50%,transparent)] lg:block" />

        <Container className="relative grid flex-1 gap-12 pb-12 pt-2 lg:grid-cols-[1fr_27rem] lg:items-center lg:py-12">
          <p className="hidden max-w-md self-end font-display text-5xl font-bold leading-[1.08] tracking-tight text-balance lg:block">
            {tagline}
          </p>

          <div className="mx-auto w-full max-w-[27rem]">
            <div className="rounded-2xl bg-white p-6 text-ink shadow-2xl shadow-black/30 sm:p-8">
              <h1 className="font-display text-3xl font-bold tracking-tight text-navy">{title}</h1>
              <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
              <div className="mt-6">{children}</div>
            </div>

            <div className="mt-5 text-center text-sm text-white/80">{footer}</div>
            {import.meta.env.VITE_ENABLE_MOCKS === "true" && (
              <p className="mt-2 text-center text-sm text-white/70">
                Demo mode: accounts are simulated, so don&apos;t enter a real password.
              </p>
            )}
          </div>
        </Container>
      </main>
    </PageShell>
  );
}

export const authLinkClass =
  "rounded font-semibold text-gold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
