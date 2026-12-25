/** Last resort for render errors and failed page chunks; plain markup so it cannot fail too. */
export default function RouteError() {
  return (
    <main className="min-h-screen bg-sand flex flex-col items-center justify-center gap-6 px-5">
      <h1 className="text-navy text-xl font-bold">Something went wrong</h1>
      <button type="button" onClick={() => window.location.reload()} className="btn-outline">
        Reload page
      </button>
    </main>
  );
}
