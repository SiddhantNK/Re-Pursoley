import React, { createContext, useContext } from 'react';

/**
 * AuthContext - Guest Profile Provider
 *
 * Provides a default guest profile so the app is directly accessible
 * without login or authentication while keeping the existing context interface.
 */

const GUEST_USER = {
  id: 'guest_user',
  name: 'Guest',
  email: 'local@repursoley.app',
};

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const value = {
    user: GUEST_USER,
    isLoading: false,
    error: null,
    isAuthenticated: true,
    loginJustSucceeded: false,
    clearLoginSuccess: () => {},
    updateProfile: () => {},
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
