import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found min-h-screen bg-ivory px-6 py-24 text-ink">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">THE SCENE HAS CHANGED</p>
        <h1 className="font-display text-7xl sm:text-8xl">404</h1>
        <p className="mt-5 text-muted">The page you are looking for is no longer here.</p>
        <Link className="button button-dark mt-9 inline-flex" href="/">Return to portfolio</Link>
      </div>
    </main>
  );
}
