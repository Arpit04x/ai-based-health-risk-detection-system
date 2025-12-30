import { Link } from 'react-router-dom';

/**
 * Navigation bar component
 */
const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-health-blue">
                AI Health Risk Prediction
              </h1>
            </div>
          </Link>
          <div className="flex space-x-4">
            <Link
              to="/"
              className="text-gray-700 hover:text-health-blue px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/form"
              className="bg-health-blue text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Check Risk
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

