
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Globe, Settings } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAccessibility } from '../contexts/AccessibilityContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const { settings, updateSettings, resetSettings } = useAccessibility();

  const languageMenuRef = useRef<HTMLDivElement>(null);
  const accessibilityMenuRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const accessibilityButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node) &&
        !languageButtonRef.current?.contains(event.target as Node)
      ) {
        setShowLanguageMenu(false);
      }

      if (
        accessibilityMenuRef.current &&
        !accessibilityMenuRef.current.contains(event.target as Node) &&
        !accessibilityButtonRef.current?.contains(event.target as Node)
      ) {
        setShowAccessibilityMenu(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/directory?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/directory', label: t('nav.directory') },
    { path: '/submit', label: t('nav.submit') },
    { path: '/events', label: t('nav.events') },
    { path: '/about', label: t('nav.about') }
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' }
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 backdrop-blur-md' : 'bg-slate-900'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Link to="/" className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-cyan-400 rounded-full"></div>
                <div className="w-6 h-6 bg-pink-500 rounded-full"></div>
                <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Glue</h1>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Connecting The Globe</p>
              </div>
            </Link>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-12">
            {navItems.map((item) => (
              <motion.div key={item.path} whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Link
                  to={item.path}
                  className={`text-lg font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-cyan-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                  aria-current={location.pathname === item.path ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="hidden md:block relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search.placeholder')}
                  className="pl-12 pr-6 py-3 w-80 bg-slate-800 border border-slate-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
                  aria-label={t('search.placeholder')}
                />
              </div>
            </form>

            <div className="relative">
              <button
                ref={languageButtonRef}
                onClick={() => {
                  setShowLanguageMenu(!showLanguageMenu);
                  setShowAccessibilityMenu(false);
                }}
                className="p-3 text-gray-300 hover:text-cyan-400 transition-colors rounded-xl hover:bg-slate-800 border border-slate-700"
                aria-label="Language selector"
                aria-expanded={showLanguageMenu}
              >
                <Globe className="w-5 h-5" />
              </button>
              <AnimatePresence>
                {showLanguageMenu && (
                  <motion.div
                    ref={languageMenuRef}
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-xl shadow-2xl border border-cyan-400/30 py-2 backdrop-blur-md"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setShowLanguageMenu(false);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-slate-700 flex items-center space-x-3 transition-colors ${
                          language === lang.code ? 'bg-slate-700 text-cyan-400' : 'text-gray-300'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button
                ref={accessibilityButtonRef}
                onClick={() => {
                  setShowAccessibilityMenu(!showAccessibilityMenu);
                  setShowLanguageMenu(false);
                }}
                className="p-3 text-gray-300 hover:text-pink-400 transition-colors rounded-xl hover:bg-slate-800 border border-pink-500/30"
                aria-label="Accessibility settings"
                aria-expanded={showAccessibilityMenu}
              >
                <Settings className="w-5 h-5" />
              </button>
              <AnimatePresence>
                {showAccessibilityMenu && (
                  <motion.div
                    ref={accessibilityMenuRef}
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-slate-800 rounded-xl shadow-2xl border border-pink-500/30 p-6 backdrop-blur-md"
                  >
                    <h3 className="font-semibold text-white mb-4 text-lg">{t('accessibility.title')}</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-3">
                          {t('accessibility.fontSize')}
                        </label>
                        <select
                          value={settings.fontSize}
                          onChange={(e) => updateSettings({ fontSize: e.target.value as any })}
                          className="w-full border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-colors"
                        >
                          <option value="small">Small</option>
                          <option value="medium">Medium</option>
                          <option value="large">Large</option>
                          <option value="extra-large">Extra Large</option>
                        </select>
                      </div>
                      
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.highContrast}
                          onChange={(e) => updateSettings({ highContrast: e.target.checked })}
                          className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-pink-400 focus:ring-pink-400 focus:ring-2 transition-colors"
                        />
                        <span className="text-sm text-gray-300 font-medium">{t('accessibility.highContrast')}</span>
                      </label>
                      
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.reducedMotion}
                          onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
                          className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-pink-400 focus:ring-pink-400 focus:ring-2 transition-colors"
                        />
                        <span className="text-sm text-gray-300 font-medium">{t('accessibility.reducedMotion')}</span>
                      </label>

                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.screenReaderMode}
                          onChange={(e) => updateSettings({ screenReaderMode: e.target.checked })}
                          className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-pink-400 focus:ring-pink-400 focus:ring-2 transition-colors"
                        />
                        <span className="text-sm text-gray-300 font-medium">{t('accessibility.screenReader')}</span>
                      </label>

                      <button
                        onClick={resetSettings}
                        className="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-lg transition-colors text-sm font-medium"
                      >
                        {t('accessibility.reset')}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 text-gray-300 hover:text-cyan-400 transition-colors rounded-full hover:bg-slate-800"
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-700 bg-slate-900"
            >
              <div className="py-6 space-y-6">
                <form onSubmit={handleSearch} className="px-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t('search.placeholder')}
                      className="w-full pl-12 pr-6 py-3 bg-slate-800 border border-slate-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>
                </form>
                
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-6 py-3 text-lg font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-cyan-400 bg-slate-800'
                        : 'text-gray-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
