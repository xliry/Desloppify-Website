import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Score } from './pages/Score';
import { Changelog } from './pages/Changelog';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fdfbf7] text-slate-800 font-sans p-8">
        <nav className="mb-8 flex gap-6 max-w-4xl mx-auto border-b-2 border-slate-800 pb-4 border-dashed">
          <Link to="/" className="text-slate-800 hover:text-blue-600 font-bold text-lg tracking-wide uppercase">Home</Link>
          <Link to="/score" className="text-slate-800 hover:text-blue-600 font-bold text-lg tracking-wide uppercase">Desloppify Score</Link>
          <Link to="/changelog" className="text-slate-800 hover:text-blue-600 font-bold text-lg tracking-wide uppercase">Changelog</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/score" element={<Score />} />
          <Route path="/changelog" element={<Changelog />} />
        </Routes>
      </div>
    </Router>
  );
}
