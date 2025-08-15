
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-cyan-400 rounded-full"></div>
                <div className="w-6 h-6 bg-pink-500 rounded-full"></div>
                <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Glue</h3>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Connecting The Globe</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/directory" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('nav.directory')}</Link></li>
              <li><Link to="/submit" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('nav.submit')}</Link></li>
              <li><Link to="/events" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('nav.events')}</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('nav.about')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('footer.documentation')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('footer.howItWorks')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('footer.mediaCitations')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">{t('footer.codingLibraries')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
