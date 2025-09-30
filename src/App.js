import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ProductsSection from './components/ProductsSection';
import SelfServiceSection from './components/SelfServiceSection';
import WhyIntactSection from './components/WhyIntactSection';
import HowItWorksSection from './components/HowItWorksSection';
import RequestAccessSection from './components/RequestAccessSection';
import ConnectSection from './components/ConnectSection';
import Footer from './components/Footer';
import BrokersPage from './pages/BrokersPage';
import MotorCarriersPage from './pages/MotorCarriersPage';
import DriversPage from './pages/DriversPage';

// Home page component
function HomePage() {
  return (
    <>
      <HeroSection />
      <SelfServiceSection />
      <HowItWorksSection />
      <ProductsSection />
      <WhyIntactSection />
      <RequestAccessSection />
      <ConnectSection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/brokers" element={<BrokersPage />} />
          <Route path="/motor-carriers" element={<MotorCarriersPage />} />
          <Route path="/drivers" element={<DriversPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
