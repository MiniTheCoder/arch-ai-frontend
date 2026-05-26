import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';

// Public pages
import Home    from './pages/Home';
import Login   from './pages/Login';
import Signup  from './pages/Signup';
import Pricing from './pages/Pricing';

// Protected tool pages
import Dashboard    from './pages/Dashboard';
import BylawChecker from './pages/BylawChecker';
import Chatbot      from './pages/Chatbot';
import CostEstimator from './pages/CostEstimator';
import SpecWriter   from './pages/SpecWriter';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/"        element={<Home />} />
          <Route path="/login"   element={<Login />} />
          <Route path="/signup"  element={<Signup />} />
          <Route path="/pricing" element={<Pricing />} />

          {/* Protected routes */}
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/bylaw"     element={<PrivateRoute><BylawChecker /></PrivateRoute>} />
          <Route path="/chat"      element={<PrivateRoute><Chatbot /></PrivateRoute>} />
          <Route path="/cost"      element={<PrivateRoute><CostEstimator /></PrivateRoute>} />
          <Route path="/spec"      element={<PrivateRoute><SpecWriter /></PrivateRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;