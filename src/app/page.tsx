"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800">
          <h1 className="mb-6 text-4xl font-bold text-gray-800 dark:text-white">
            Willkommen zu Next.js!
          </h1>

          <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
            Eine einfache App mit Counter-Beispiel
          </p>

          <div className="flex flex-col items-center gap-4">
            <div className="text-6xl font-bold text-indigo-600 dark:text-indigo-400">
              {count}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setCount(count - 1)}
                className="rounded-lg bg-red-500 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-red-600"
              >
                - Minus
              </button>

              <button
                onClick={() => setCount(count + 1)}
                className="rounded-lg bg-green-500 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-green-600"
              >
                + Plus
              </button>
            </div>

            <button
              onClick={() => setCount(0)}
              className="mt-4 rounded-lg bg-gray-500 px-6 py-2 text-white transition-colors hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </div>

        <footer className="mt-8 text-gray-500 dark:text-gray-400">
          Erstellt mit Next.js & Tailwind CSS
        </footer>
      </main>
    </div>
  );
}
