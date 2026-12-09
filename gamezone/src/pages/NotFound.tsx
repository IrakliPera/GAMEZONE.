import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-black text-purple-500">404</h1>

      <p className="mt-4 text-xl">Page not found</p>

      <Link
        to="/"
        className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-bold transition hover:bg-purple-700"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
