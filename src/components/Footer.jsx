/**
 * Footer component with disclaimer
 */
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center">
          <p className="text-sm text-gray-300">
            <strong>Disclaimer:</strong> This system is for educational purposes only and not a medical diagnosis.
            Please consult with a qualified healthcare professional for medical advice.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            © 2024 AI Health Risk Prediction System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

