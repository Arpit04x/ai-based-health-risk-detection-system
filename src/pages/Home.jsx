import { Link } from 'react-router-dom';

/**
 * Home page with hero section
 */
const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-grow flex items-center justify-center background-image background-fallback px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            AI-Based Health Risk Prediction System
          </h1>
          <p className="text-xl sm:text-2xl text-white mb-8 leading-relaxed drop-shadow-md">
            Leverage the power of artificial intelligence to assess your health risk factors.
            Our advanced AI model analyzes your health metrics to provide personalized risk predictions
            and actionable health insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/form"
              className="bg-health-blue hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Check Your Health Risk
            </Link>
          </div>
          
          {/* Features Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
              <p className="text-gray-600">
                Advanced machine learning algorithms analyze your health data
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Analysis</h3>
              <p className="text-gray-600">
                Multiple health metrics evaluated for accurate risk assessment
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-2">Personalized Insights</h3>
              <p className="text-gray-600">
                Get tailored health advice based on your risk profile
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

