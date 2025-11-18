'use client';
import Image from 'next/image';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800 px-6">
      <div className="max-w-md text-center">
        <div className="w-60 h-60  mx-auto my-4 relative">
          <Image
            src="/hamster.jpg"
            alt="Playful hamster"
            fill
            className="object-contain rounded-full"
            priority
          />
        </div>


        <h1 className="text-2xl font-semibold mb-2">Well, that’s awkward 🐹</h1>
        <p className="text-gray-600 mb-3">
          Our hamsters tripped over a cable and things went sideways.
        </p>
        <p className="text-gray-500 mb-6">
          Try refreshing the page — they’re already spinning the wheel again.
        </p>

        <div className="flex justify-center gap-3">
          <button
            onClick={() => reset()}
            className="px-4 py-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white transition"
          >
            Try Again
          </button>

          <a
            href="/"
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
          >
            Go Home
          </a>
        </div>

        {error?.digest && (
          <p className="text-xs text-gray-400 mt-4">
            Error ID: <span className="font-mono">{error.digest}</span>
          </p>
        )}
      </div>
    </main>
  );
}