import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BylawChecker from './pages/BylawChecker';
import Chatbot from './pages/Chatbot';
import CostEstimator from './pages/CostEstimator';
import SpecWriter from './pages/SpecWriter';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bylaw-checker" element={<BylawChecker />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/cost-estimator" element={<CostEstimator />} />
        <Route path="/spec-writer" element={<SpecWriter />} />
      </Routes>
    </Router>
  );
}

export default App;