import { Link } from 'react-router-dom';

export const NotFoundLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-primary-500">404</h1>
          <p className="text-2xl font-semibold text-secondary-900">Page Not Found</p>
          <p className="text-secondary-600">
            Sorry, the page you're looking for doesn't exist.
          </p>
        </div>
        <Link
          to="/dashboard"
          className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};
