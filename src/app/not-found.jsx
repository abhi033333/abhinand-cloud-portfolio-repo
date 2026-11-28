import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">
        This page doesn&apos;t exist. The portfolio lives on the home page.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex rounded-md bg-accent px-5 py-3 font-medium text-on-accent transition-opacity hover:opacity-90"
        >
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
