import React from "react";
import { Link } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import {
  RealtimeIcon,
  UserDiscoveryIcon,
  SecureIcon,
  ResponsiveIcon,
} from "../components/landing/FeatureIcons";
import Logo from "../components/common/Logo";

// --- Sub-Components ---

// 1. Header Component
const LandingHeader = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="absolute top-0 left-0 right-0 z-10 py-6 px-4 md:px-8">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          {/* <FluxLogo /> */}
          <Logo />
          <span className="text-2xl font-bold text-gray-900 dark:text-white tracking-wider">
            FLUX
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-2 md:gap-4">
          <Link
            to="/login"
            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium rounded-lg"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 shadow-sm"
          >
            Get Started
          </Link>
          <button
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </nav>
      </div>
    </header>
  );
};

// 2. Combined Hero & Features Section
const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center text-center bg-gray-50 dark:bg-gray-900 pt-20">
    <div className="container mx-auto px-4 py-16">
      {/* Main Headline */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
        Connect Instantly
      </h1>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
        Experience seamless real-time messaging with a modern, intuitive
        interface. Built for speed, security, and simplicity.
      </p>

      {/* Call to Action Buttons */}
      <div className="flex justify-center gap-4 mb-20">
        <Link
          to="/signup"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 text-lg shadow-md transition-transform hover:scale-105"
        >
          Start Chatting Now
        </Link>
      </div>

      {/* Integrated Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-5xl mx-auto">
        <FeatureCard
          icon={<RealtimeIcon />}
          title="Real-time Messaging"
          description="Instantly send and receive messages with Socket.IO."
        />
        <FeatureCard
          icon={<SecureIcon />}
          title="Secure & Private"
          description="Protected by JWT authentication and secure routes."
        />
        <FeatureCard
          icon={<ResponsiveIcon />}
          title="Fast & Responsive"
          description="A snappy, modern UI built with React and Tailwind."
        />
        <FeatureCard
          icon={<UserDiscoveryIcon />}
          title="User Discovery"
          description="Find and connect with other users in the system."
        />
      </div>
    </div>
  </section>
);

// Helper for FeaturesSection
const FeatureCard = ({ icon, title, description }) => (
  <div className="text-center">
    <div className="flex justify-center items-center mb-4 w-16 h-16 mx-auto bg-blue-100 dark:bg-gray-800 rounded-full text-blue-600 dark:text-blue-400">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
      {title}
    </h3>
    <p className="text-gray-600 dark:text-gray-400">{description}</p>
  </div>
);

// 3. Footer Section
const LandingFooter = () => (
  <footer className="py-8 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
    <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
      <div className="flex items-center gap-3 mb-4 sm:mb-0">
        {/* <FluxLogo /> */}
        <Logo />
        <span className="text-lg font-bold text-gray-900 dark:text-white tracking-wider">
          FLUX
        </span>
      </div>
      <p className="text-gray-500 dark:text-gray-500 text-sm">
        © 2025 FLUX. All rights reserved.
      </p>
    </div>
  </footer>
);

// --- Main Landing Page ---
const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-200">
      <LandingHeader />
      <main className="flex-grow">
        <HeroSection />
      </main>
      <LandingFooter />
    </div>
  );
};

export default LandingPage;
