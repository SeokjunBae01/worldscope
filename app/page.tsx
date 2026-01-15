"use client";

import { useState } from 'react';
import LandingPage from './components/LandingPage';
import MainDashboard from './components/MainDashboard';

export default function Home() {
  const [showMainDashboard, setShowMainDashboard] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleExplore = () => {
    setIsAnimating(true);
    // Animation duration is 2-3 seconds as per spec, so we'll set a timeout for 2.5 seconds
    setTimeout(() => {
      setShowMainDashboard(true);
      setIsAnimating(false);
    }, 2500); 
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {!showMainDashboard ? (
        <LandingPage onExplore={handleExplore} isAnimating={isAnimating} />
      ) : (
        <MainDashboard />
      )}
    </div>
  );
}
