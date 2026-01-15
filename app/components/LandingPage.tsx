"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onExplore: () => void;
  isAnimating: boolean;
}

export default function LandingPage({ onExplore, isAnimating }: LandingPageProps) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Cloud background using Framer Motion */}
      <motion.div
        initial={{ opacity: 1, y: "0%" }}
        animate={isAnimating ? { opacity: 0, y: "-100%" } : {}}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-br from-blue-300 via-white to-gray-200 z-10 opacity-90"
      ></motion.div>
      <motion.div
        initial={{ opacity: 1, y: "0%" }}
        animate={isAnimating ? { opacity: 0, y: "100%" } : {}}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.1 }}
        className="absolute inset-0 bg-gradient-to-tl from-gray-200 via-white to-blue-300 z-10 opacity-90"
      ></motion.div>
      <motion.div
        initial={{ opacity: 1, x: "0%" }}
        animate={isAnimating ? { opacity: 0, x: "-100%" } : {}}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.2 }}
        className="absolute inset-0 bg-gradient-to-tr from-white via-blue-200 to-blue-300 z-10 opacity-90"
      ></motion.div>
      <motion.div
        initial={{ opacity: 1, x: "0%" }}
        animate={isAnimating ? { opacity: 0, x: "100%" } : {}}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
        className="absolute inset-0 bg-gradient-to-bl from-blue-300 via-white to-blue-200 z-10 opacity-90"
      ></motion.div>

      <div className="relative z-20 flex flex-col items-center justify-center p-4 text-center">
        {/* WorldScope Logo from SVG */}
        <Image
          src="/worldscope-logo.svg"
          alt="WorldScope Logo"
          width={250}
          height={100}
          className="mb-5 drop-shadow-glow-text animate-slide-in-up"
          style={{ animationDelay: '0.2s' }}
          priority
        />

        {/* Illustration */}
        <div
          className="mx-auto w-full max-w-md h-auto mb-12 animate-slide-in-up relative"
          style={{ animationDelay: '0.6s' }}
        >
          <Image
            src="/boy-with-scope.png"
            alt="Boy with Telescope"
            width={400}
            height={400}
            className="mx-auto"
            priority
          />
        </div>

        {/* Entry Button */}
        <button
          onClick={onExplore}
          disabled={isAnimating}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-10 rounded-full text-xl md:text-2xl transition duration-300 transform hover:scale-105 shadow-glow-button animate-slide-in-up disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ animationDelay: '0.8s' }}
        >
          오늘의 브리핑 보기
        </button>
      </div>
    </div>
  );
}