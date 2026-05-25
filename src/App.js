import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BylawChecker from './pages/BylawChecker';
import Chatbot from './pages/Chatbot';
import CostEstimator from './pages/CostEstimator';
import SpecWriter from './pages/SpecWriter';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"       element={<Home />} />
        <Route path="/bylaw"  element={<BylawChecker />} />
        <Route path="/chat"   element={<Chatbot />} />
        <Route path="/cost"   element={<CostEstimator />} />
        <Route path="/spec"   element={<SpecWriter />} />
      </Routes>
    </Router>
  );
}

export default App;