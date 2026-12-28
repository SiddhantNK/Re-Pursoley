import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import ThemeProvider from './context/ThemeContext';
import IntroProvider from './context/IntroContext';
import AuthProvider from './context/AuthContext';
import ProjectProvider from './context/ProjectContext';

// Components
import IntroWalkthrough from './components/IntroWalkthrough';
import Navbar from './components/Navbar';
import RoamingGhost from './components/RoamingGhost';
import { useIntro } from './context/IntroContext';

// Pages
import Dashboard from './pages/Dashboard';
import Crypt from './pages/Crypt';
import GraveView from './pages/GraveView';
import RevivePage from './pages/RevivePage';
import Autopsy from './pages/Autopsy';

/**
 * App Content Component
 * Separated so useIntro hook works
 */
const AppContent = () => {
  const { showIntro, closeIntro } = useIntro();

  return (
    <div className="min-h-screen">
      <Router>
        <Navbar />
        <RoamingGhost />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/crypt" element={<Crypt />} />
          <Route path="/grave/:projectId" element={<GraveView />} />
          <Route path="/revive" element={<RevivePage />} />
          <Route path="/revive/:projectId" element={<RevivePage />} />
          <Route path="/autopsy" element={<Autopsy />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>

        {/* Global Intro Walkthrough */}
        <IntroWalkthrough isOpen={showIntro} onClose={closeIntro} />
      </Router>
    </div>
  );
};

/**
 * Main App Component
 * All providers wrapped here
 */
const App = () => {
  return (
    <ThemeProvider>
      <IntroProvider>
        <AuthProvider>
          <ProjectProvider>
            <AppContent />
          </ProjectProvider>
        </AuthProvider>
      </IntroProvider>
    </ThemeProvider>
  );
};

export default App;
