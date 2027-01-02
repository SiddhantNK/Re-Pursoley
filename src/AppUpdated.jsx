import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import ThemeProvider from './context/ThemeContext';
import IntroProvider, { useIntro } from './context/IntroContext';
import AuthProvider, { useAuth } from './context/AuthContext';
import ProjectProvider from './context/ProjectContext';

// Components
import IntroWalkthrough from './components/IntroWalkthrough';
import Navbar from './components/Navbar';
import RoamingGhost from './components/RoamingGhost';

// Pages
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Crypt from './pages/Crypt';
import GraveView from './pages/GraveView';
import RevivePage from './pages/RevivePage';
import Autopsy from './pages/Autopsy';
import SalvageInventory from './pages/SalvageInventory';

const ProtectedRoute = ({ element }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-theme-bg flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-6 h-6 border-2 border-theme-border border-t-theme-accent rounded-full animate-spin mx-auto" />
          <p className="text-meta text-theme-text-muted">Loading archive...</p>
        </div>
      </div>
    );
  }

  return user ? element : <Navigate to="/auth" replace />;
};

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const { showIntro, closeIntro } = useIntro();

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text">
      <Router>
        {user && <Navbar />}
        {user && <RoamingGhost />}

        <Routes>
          <Route
            path="/auth"
            element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />}
          />
          <Route
            path="/"
            element={
              isLoading ? null : user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
          <Route path="/crypt" element={<ProtectedRoute element={<Crypt />} />} />
          <Route path="/grave/:projectId" element={<ProtectedRoute element={<GraveView />} />} />
          <Route path="/revive" element={<ProtectedRoute element={<RevivePage />} />} />
          <Route path="/revive/:projectId" element={<ProtectedRoute element={<RevivePage />} />} />
          <Route path="/autopsy" element={<ProtectedRoute element={<Autopsy />} />} />
          <Route path="/salvage" element={<ProtectedRoute element={<SalvageInventory />} />} />
          <Route path="*" element={<Navigate to={user ? '/dashboard' : '/auth'} replace />} />
        </Routes>

        <IntroWalkthrough isOpen={showIntro} onClose={closeIntro} />
      </Router>
    </div>
  );
};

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
