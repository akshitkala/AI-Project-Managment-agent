import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="text-center space-y-6 max-w-md">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-500">404</p>
        <h1 className="text-2xl font-semibold text-gray-900">Page not found</h1>
        <p className="text-sm text-gray-700">
          The client or page you're looking for doesn't exist or may have been removed.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
