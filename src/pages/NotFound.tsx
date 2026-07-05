import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold text-ink">404</h1>
        <p className="mt-4 font-body text-lg text-mist">Page not found.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 font-body text-sm font-semibold text-white transition-colors hover:bg-signal/90"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
