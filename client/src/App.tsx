import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import Home from './pages/Home';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProjects from './pages/admin/Projects';
import AdminProfile from './pages/admin/Profile';
import AdminNotes from './pages/admin/Notes';
import AdminLayout from './components/admin/AdminLayout';
import ParticleBackground from './components/ParticleBackground';
import MouseParticles from './components/MouseParticles';
import ProtectedRoute from './components/ProtectedRoute';
import AIAssistant from './components/AIAssistant';
import api from './utils/api';

function App() {
  useEffect(() => {
    // Track visit
    api.post('/visits').catch(() => {});
  }, []);

  return (
    <>
      <div className="noise-overlay" />
      <ParticleBackground />
      <MouseParticles />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="articles" element={<AdminNotes />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>
        </Routes>
      </AnimatePresence>
      <AIAssistant />
    </>
  );
}

export default App;
