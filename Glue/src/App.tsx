
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Directory from './pages/Directory';
import SubmitResource from './pages/SubmitResource';
import Events from './pages/Events';
import About from './pages/About';
import AccessibilityPanel from './components/AccessibilityPanel';

function App() {
  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-slate-900">
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 5000,
                style: { 
                  background: '#1e293b', 
                  color: '#fff',
                  fontSize: '16px',
                  borderRadius: '12px',
                  border: '1px solid #334155'
                },
                success: { 
                  style: { background: '#22c55e', color: '#fff' } 
                },
                error: { 
                  style: { background: '#ef4444', color: '#fff' } 
                }
              }}
            />
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/directory" element={<Directory />} />
                <Route path="/submit" element={<SubmitResource />} />
                <Route path="/events" element={<Events />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </main>
            <Footer />
            <AccessibilityPanel />
          </div>
        </Router>
      </LanguageProvider>
    </AccessibilityProvider>
  );
}

export default App;
