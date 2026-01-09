import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Projects from './components/Projects';
import Clients from './components/Clients';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

import AdminPanel from './admin/AdminPanel';

function LandingPage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Projects />
      <Clients />
      <Newsletter />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminPanel />} />
    </Routes>
  );
}

export default App;
