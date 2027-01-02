import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Archive,
  Menu,
  X,
  LogOut,
  HelpCircle,
  Sun,
  Moon,
  Plus,
} from 'lucide-react';

import NewBurialModal from './NewBurialModal';
import { useAuth } from '../context/AuthContext';
import { useIntro } from '../context/IntroContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { openIntro } = useIntro();
  const { toggleTheme, isDark } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [burialModalOpen, setBurialModalOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Crypt', path: '/crypt' },
    { label: 'Revive', path: '/revive' },
    { label: 'Autopsy', path: '/autopsy' },
    { label: 'Salvage', path: '/salvage' },
  ];

  const isActive = (path) =>
    path === '/revive' ? location.pathname.startsWith('/revive') : location.pathname === path;

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'K';

  return (
    <>
      <header className="sticky top-0 z-40 glass-nav">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Left: Brand */}
            <Link to="/dashboard" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-7 h-7 rounded bg-theme-accent text-theme-accent-foreground flex items-center justify-center">
                <Archive className="w-4 h-4" />
              </div>
              <span className="font-serif-title text-body font-semibold text-theme-text tracking-tight">
                The Graveyard
              </span>
            </Link>

            {/* Center: Primary Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-1.5 rounded text-meta font-medium transition-colors ${
                      active
                        ? 'text-theme-accent bg-theme-accent-surface'
                        : 'text-theme-text-muted hover:text-theme-text'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: One prominent action + compact utilities */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBurialModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-meta font-medium transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Burial</span>
              </button>

              <button
                onClick={() => openIntro()}
                className="p-2 text-theme-text-muted hover:text-theme-text rounded transition-colors"
                aria-label="Guide"
                title="Guide"
              >
                <HelpCircle className="w-4 h-4" />
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 text-theme-text-muted hover:text-theme-text rounded transition-colors"
                aria-label="Toggle theme"
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen((v) => !v)}
                  className="w-7 h-7 rounded-full bg-theme-surface-tertiary border border-theme-border text-theme-text text-meta font-medium flex items-center justify-center hover:border-theme-accent transition-colors"
                  aria-label="Account menu"
                >
                  {initials}
                </button>

                {profileDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 surface-elevated rounded-lg shadow-lg p-1 z-50"
                    onClick={() => setProfileDropdownOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-theme-border">
                      <p className="text-meta font-semibold text-theme-text truncate">{user?.name}</p>
                      <p className="text-meta text-theme-text-muted truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-meta text-theme-destructive hover:bg-theme-destructive-surface rounded transition-colors mt-1"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign out</span>
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden p-2 text-theme-text-muted hover:text-theme-text rounded"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-theme-border space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded text-meta font-medium ${
                    isActive(item.path)
                      ? 'text-theme-accent bg-theme-accent-surface'
                      : 'text-theme-text-muted hover:text-theme-text'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setBurialModalOpen(true);
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 rounded bg-theme-accent text-theme-accent-foreground text-meta font-medium"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Burial</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <NewBurialModal isOpen={burialModalOpen} onClose={() => setBurialModalOpen(false)} />
    </>
  );
};

export default Navbar;
