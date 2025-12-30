# AI-Based Health Risk Prediction System

A modern, responsive React frontend application for predicting health risks using AI. This application provides an intuitive interface for users to input their health metrics and receive AI-powered risk assessments with visualizations and personalized health advice.

## Features

- 🏠 **Home Page**: Beautiful hero section with feature highlights
- 📝 **Health Risk Form**: Comprehensive form with validation for health metrics
- 📊 **Result Visualization**: Interactive charts showing risk levels and probabilities
- 💡 **AI-Generated Advice**: Personalized health recommendations based on risk assessment
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Professional healthcare-themed design with Tailwind CSS

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Beautiful and composable charts
- **Axios** - HTTP client for API calls

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8000`

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## Project Structure

```
proj1/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation bar component
│   │   └── Footer.jsx      # Footer with disclaimer
│   ├── pages/
│   │   ├── Home.jsx        # Home page with hero section
│   │   ├── HealthRiskForm.jsx  # Form for health data input
│   │   └── Result.jsx      # Results page with charts
│   ├── services/
│   │   └── api.js          # API service with Axios
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles with Tailwind
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## API Integration

The application expects a backend API at `http://localhost:8000` with the following endpoint:

### POST `/predict`

**Request Body:**
```json
{
  "age": 45,
  "gender": "Male",
  "blood_pressure": 120,
  "cholesterol": 200,
  "bmi": 25.5,
  "blood_sugar": 100,
  "smoking": false,
  "physical_activity": "medium"
}
```

**Expected Response:**
```json
{
  "risk_level": "Medium",
  "probability": 0.65,
  "risk_probability": 0.65
}
```

To change the API URL, edit `src/services/api.js` and update the `API_BASE_URL` constant.

## Form Fields

The health risk form collects the following information:

- **Age**: Number (1-120)
- **Gender**: Male / Female / Other
- **Blood Pressure**: Number in mmHg (50-250)
- **Cholesterol Level**: Number in mg/dL (0-500)
- **BMI**: Body Mass Index (10-50)
- **Blood Sugar Level**: Number in mg/dL (0-500)
- **Smoking Status**: Yes / No
- **Physical Activity Level**: Low / Medium / High

All fields are required and validated before submission.

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Color Scheme

The application uses a healthcare-themed color palette:

- **Health Blue**: Primary color for buttons and accents
- **Health Green**: Low risk indicator
- **Health Yellow**: Medium risk indicator
- **Health Red**: High risk indicator

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Disclaimer

This system is for educational purposes only and not a medical diagnosis. Please consult with a qualified healthcare professional for medical advice.

## License

This project is for educational purposes.

## Background Image

The website includes support for a background image across all pages. To add your own background image:

1. Place your image file in the `public` folder
2. Name it `background-image.jpg` (or update the path in `src/index.css`)
3. Supported formats: JPG, PNG, WebP
4. Recommended size: 1920x1080 or larger

The CSS includes a semi-transparent overlay to ensure text remains readable. If no image is provided, a beautiful gradient fallback will be displayed.

See `public/README.md` for more details and image suggestions.

## Troubleshooting

### Backend Connection Issues

If you see connection errors:
1. Ensure your backend API is running on `http://localhost:8000`
2. Check CORS settings on your backend to allow requests from the frontend
3. Verify the API endpoint matches the expected format

### Port Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the actual port number.

### Build Errors

If you encounter build errors:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Clear your browser cache

