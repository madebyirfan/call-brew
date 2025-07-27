// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-white text-center px-4">
      <h1 className="text-6xl font-bold text-[#4B2E2E] mb-4">404</h1>
      <p className="text-xl text-gray-700 mb-6">Oops! Page not found.</p>
      <Link
        href="/"
        className="px-6 py-2 bg-[#4B2E2E] text-white rounded-full hover:bg-[#3b1f1f] transition"
      >
        Go back home
      </Link>
    </div>
  );
}
