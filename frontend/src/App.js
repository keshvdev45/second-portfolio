import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import { 
  HomePage, 
  AboutPage, 
  ProjectsPage, 
  ToolsPage, 
  AIPage, 
  ContactPage,
  Navigation 
} from './components';

function App() {
  return (
    <div className="App">
      <Router>
        <div className="min-h-screen bg-black text-white overflow-x-hidden">
          <Navigation />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/ai" element={<AIPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </AnimatePresence>
        </div>
      </Router>
    </div>
  );
}

export default App;