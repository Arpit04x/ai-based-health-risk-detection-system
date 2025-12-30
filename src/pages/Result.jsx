import { useLocation, useNavigate, Link } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

/**
 * Result page displaying health risk prediction
 */
const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const prediction = location.state?.prediction;

  // If no prediction data, redirect to form
  if (!prediction) {
    navigate('/form');
    return null;
  }

  // Extract risk level and probability from prediction
  // Assuming backend returns: { risk_level: 'Low'|'Medium'|'High', probability: 0.75, ... }
  const riskLevel = prediction.risk_level || prediction.risk || 'Unknown';
  const probability = prediction.probability || prediction.risk_probability || 0;
  const probabilityPercent = (probability * 100).toFixed(1);

  // Determine color based on risk level
  const getRiskColor = (level) => {
    const normalizedLevel = level.toLowerCase();
    if (normalizedLevel.includes('low')) return 'health-green';
    if (normalizedLevel.includes('medium')) return 'health-yellow';
    if (normalizedLevel.includes('high')) return 'health-red';
    return 'gray';
  };

  const riskColor = getRiskColor(riskLevel);

  // Prepare data for charts
  const pieData = [
    { name: 'Risk Probability', value: parseFloat(probabilityPercent) },
    { name: 'Safe Zone', value: 100 - parseFloat(probabilityPercent) }
  ];

  const barData = [
    { name: 'Risk Level', value: parseFloat(probabilityPercent) }
  ];

  // Generate health advice based on risk level
  const getHealthAdvice = (level) => {
    const normalizedLevel = level.toLowerCase();
    if (normalizedLevel.includes('low')) {
      return {
        title: 'Great News!',
        advice: [
          'Your health risk is low. Continue maintaining a healthy lifestyle.',
          'Keep up with regular exercise and a balanced diet.',
          'Schedule annual health check-ups to monitor your health.',
          'Stay hydrated and get adequate sleep (7-9 hours per night).'
        ]
      };
    } else if (normalizedLevel.includes('medium')) {
      return {
        title: 'Moderate Risk Detected',
        advice: [
          'Your health risk is moderate. Consider making lifestyle improvements.',
          'Increase physical activity - aim for at least 150 minutes of moderate exercise per week.',
          'Focus on a balanced diet rich in fruits, vegetables, and whole grains.',
          'Consider reducing stress through meditation or relaxation techniques.',
          'Consult with a healthcare professional for personalized guidance.'
        ]
      };
    } else {
      return {
        title: 'High Risk - Action Needed',
        advice: [
          'Your health risk is high. Immediate attention is recommended.',
          'Schedule an appointment with a healthcare professional as soon as possible.',
          'Consider making significant lifestyle changes: quit smoking, increase exercise, improve diet.',
          'Monitor your health metrics regularly and follow medical advice.',
          'This is a critical time to take proactive steps for your health.'
        ]
      };
    }
  };

  const advice = getHealthAdvice(riskLevel);

  const COLORS = {
    'health-green': '#10b981',
    'health-yellow': '#f59e0b',
    'health-red': '#ef4444',
    'gray': '#6b7280'
  };

  // Get Tailwind classes based on risk color
  const getRiskClasses = (type) => {
    const baseClasses = {
      'health-green': {
        bg: 'bg-green-100',
        border: 'border-green-500',
        text: 'text-green-600'
      },
      'health-yellow': {
        bg: 'bg-yellow-100',
        border: 'border-yellow-500',
        text: 'text-yellow-600'
      },
      'health-red': {
        bg: 'bg-red-100',
        border: 'border-red-500',
        text: 'text-red-600'
      },
      'gray': {
        bg: 'bg-gray-100',
        border: 'border-gray-500',
        text: 'text-gray-600'
      }
    };
    return baseClasses[riskColor] || baseClasses['gray'];
  };

  const riskClasses = getRiskClasses(riskColor);

  return (
    <div className="min-h-screen background-image background-fallback py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Risk Level Card */}
        <div className="bg-white shadow-xl rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Your Health Risk Assessment
          </h2>
          
          <div className="text-center mb-8">
            <div className={`inline-block px-8 py-4 rounded-lg ${riskClasses.bg} border-4 ${riskClasses.border} mb-4`}>
              <p className="text-sm text-gray-600 mb-2">Risk Level</p>
              <p className={`text-4xl font-bold ${riskClasses.text}`}>
                {riskLevel.toUpperCase()}
              </p>
            </div>
            <p className="text-2xl font-semibold text-gray-700 mt-4">
              Risk Probability: <span className={riskClasses.text}>{probabilityPercent}%</span>
            </p>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Pie Chart */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-center">Risk Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === 0 ? COLORS[riskColor] : '#e5e7eb'} 
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-center">Risk Probability</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="value" fill={COLORS[riskColor]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Health Advice Card */}
        <div className="bg-white shadow-xl rounded-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {advice.title}
          </h3>
          <div className="space-y-3">
            {advice.advice.map((item, index) => (
              <div key={index} className="flex items-start">
                <span className={`${riskClasses.text} mr-3 mt-1`}>•</span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/form"
            className="bg-health-blue hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg text-center"
          >
            Check Another Assessment
          </Link>
          <Link
            to="/"
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg text-center"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Result;

