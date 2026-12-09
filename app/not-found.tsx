import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-6xl font-bold text-black">404</h1>
      <p className="mt-4 text-lg text-gray-600">Page not found.</p>
      <Link href="/" className="mt-8 inline-block text-black font-medium hover:underline">
        Go home
      </Link>
    </main>
  );
}
