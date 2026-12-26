import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="page grid min-h-dvh place-items-center">
      <div className="glass max-w-lg p-8 sm:p-12">
        <h1 className="text-4xl font-medium tracking-[-0.03em]">This page doesn’t exist</h1>
        <p className="mt-4 text-lg text-soft">The link may be old or mistyped. Everything on this site lives on the home page.</p>
        <a href="/" className="btn-primary mt-8">
          <ArrowLeft size={17} aria-hidden /> Go to the home page
        </a>
      </div>
    </main>
  );
}
