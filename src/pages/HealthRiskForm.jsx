import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { predictHealthRisk } from '../services/api';

/**
 * Health Risk Form page with validation
 */
const HealthRiskForm = () => {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    blood_pressure: '',
    cholesterol: '',
    bmi: '',
    blood_sugar: '',
    smoking: '',
    physical_activity: '',
  });

  // Form validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setSubmitError('');
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    const newErrors = {};

    // Age validation
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (isNaN(formData.age) || formData.age < 1 || formData.age > 120) {
      newErrors.age = 'Please enter a valid age (1-120)';
    }

    // Gender validation
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    // Blood Pressure validation
    if (!formData.blood_pressure) {
      newErrors.blood_pressure = 'Blood pressure is required';
    } else if (isNaN(formData.blood_pressure) || formData.blood_pressure < 50 || formData.blood_pressure > 250) {
      newErrors.blood_pressure = 'Please enter a valid blood pressure (50-250)';
    }

    // Cholesterol validation
    if (!formData.cholesterol) {
      newErrors.cholesterol = 'Cholesterol level is required';
    } else if (isNaN(formData.cholesterol) || formData.cholesterol < 0 || formData.cholesterol > 500) {
      newErrors.cholesterol = 'Please enter a valid cholesterol level (0-500)';
    }

    // BMI validation
    if (!formData.bmi) {
      newErrors.bmi = 'BMI is required';
    } else if (isNaN(formData.bmi) || formData.bmi < 10 || formData.bmi > 50) {
      newErrors.bmi = 'Please enter a valid BMI (10-50)';
    }

    // Blood Sugar validation
    if (!formData.blood_sugar) {
      newErrors.blood_sugar = 'Blood sugar level is required';
    } else if (isNaN(formData.blood_sugar) || formData.blood_sugar < 0 || formData.blood_sugar > 500) {
      newErrors.blood_sugar = 'Please enter a valid blood sugar level (0-500)';
    }

    // Smoking validation
    if (!formData.smoking) {
      newErrors.smoking = 'Smoking status is required';
    }

    // Physical Activity validation
    if (!formData.physical_activity) {
      newErrors.physical_activity = 'Physical activity level is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert form data to numbers where needed
      const submissionData = {
        age: parseInt(formData.age),
        gender: formData.gender,
        blood_pressure: parseFloat(formData.blood_pressure),
        cholesterol: parseFloat(formData.cholesterol),
        bmi: parseFloat(formData.bmi),
        blood_sugar: parseFloat(formData.blood_sugar),
        smoking: formData.smoking === 'Yes',
        physical_activity: formData.physical_activity.toLowerCase(),
      };

      const result = await predictHealthRisk(submissionData);
      
      // Navigate to result page with prediction data
      navigate('/result', { state: { prediction: result } });
    } catch (error) {
      setSubmitError(error.message || 'Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen background-image background-fallback py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow-xl rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Health Risk Assessment Form
          </h2>
          <p className="text-gray-600 mb-8 text-center">
            Please fill in your health information to get an AI-powered risk prediction
          </p>

          {submitError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{submitError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Age */}
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                Age <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.age ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your age"
              />
              {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age}</p>}
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                Gender <span className="text-red-500">*</span>
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.gender ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender}</p>}
            </div>

            {/* Blood Pressure */}
            <div>
              <label htmlFor="blood_pressure" className="block text-sm font-medium text-gray-700 mb-2">
                Blood Pressure (mmHg) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="blood_pressure"
                name="blood_pressure"
                value={formData.blood_pressure}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.blood_pressure ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 120"
              />
              {errors.blood_pressure && <p className="mt-1 text-sm text-red-600">{errors.blood_pressure}</p>}
            </div>

            {/* Cholesterol */}
            <div>
              <label htmlFor="cholesterol" className="block text-sm font-medium text-gray-700 mb-2">
                Cholesterol Level (mg/dL) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="cholesterol"
                name="cholesterol"
                value={formData.cholesterol}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.cholesterol ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 200"
              />
              {errors.cholesterol && <p className="mt-1 text-sm text-red-600">{errors.cholesterol}</p>}
            </div>

            {/* BMI */}
            <div>
              <label htmlFor="bmi" className="block text-sm font-medium text-gray-700 mb-2">
                BMI (Body Mass Index) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.1"
                id="bmi"
                name="bmi"
                value={formData.bmi}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.bmi ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 22.5"
              />
              {errors.bmi && <p className="mt-1 text-sm text-red-600">{errors.bmi}</p>}
            </div>

            {/* Blood Sugar */}
            <div>
              <label htmlFor="blood_sugar" className="block text-sm font-medium text-gray-700 mb-2">
                Blood Sugar Level (mg/dL) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="blood_sugar"
                name="blood_sugar"
                value={formData.blood_sugar}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.blood_sugar ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 100"
              />
              {errors.blood_sugar && <p className="mt-1 text-sm text-red-600">{errors.blood_sugar}</p>}
            </div>

            {/* Smoking Status */}
            <div>
              <label htmlFor="smoking" className="block text-sm font-medium text-gray-700 mb-2">
                Smoking Status <span className="text-red-500">*</span>
              </label>
              <select
                id="smoking"
                name="smoking"
                value={formData.smoking}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.smoking ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select smoking status</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              {errors.smoking && <p className="mt-1 text-sm text-red-600">{errors.smoking}</p>}
            </div>

            {/* Physical Activity */}
            <div>
              <label htmlFor="physical_activity" className="block text-sm font-medium text-gray-700 mb-2">
                Physical Activity Level <span className="text-red-500">*</span>
              </label>
              <select
                id="physical_activity"
                name="physical_activity"
                value={formData.physical_activity}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-health-blue focus:border-transparent ${
                  errors.physical_activity ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select activity level</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              {errors.physical_activity && <p className="mt-1 text-sm text-red-600">{errors.physical_activity}</p>}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-health-blue hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg text-lg transition-all ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : 'transform hover:scale-105'
                } shadow-lg`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  'Get Risk Prediction'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HealthRiskForm;

