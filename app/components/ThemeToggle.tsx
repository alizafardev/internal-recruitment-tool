"use client";

import { useTheme } from '../contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const { isDarkMode, toggleTheme } = useTheme();

  const sizeClasses = {
    sm: 'p-2 text-sm',
    md: 'p-3 text-base',
    lg: 'p-4 text-lg'
  };

  return (
    <button
      onClick={toggleTheme}
      className={`rounded-full transition-all duration-300 ${sizeClasses[size]} ${className} ${
        isDarkMode
          ? "bg-yellow-400 hover:bg-yellow-300 text-gray-900 shadow-lg hover:shadow-xl"
          : "bg-gray-800 hover:bg-gray-700 text-white shadow-lg hover:shadow-xl"
      }`}
      aria-label="Toggle theme"
      title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? "☀️" : "🌙"}
    </button>
  );
};
