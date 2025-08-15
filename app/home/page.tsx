"use client";

import { useTheme } from "../contexts/ThemeContext";
import Scheduling from "./Scheduling";

export default function Home() {
  const { isDarkMode } = useTheme();

  return (
    <div className="flex-1">
      {/* Page Header */}
      <div
        className={`p-8 ${isDarkMode ? "bg-gray-800" : "bg-white"} border-b ${
          isDarkMode ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1
              className={`text-4xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Interview Scheduling Dashboard
            </h1>
            <p
              className={`text-xl max-w-2xl mx-auto leading-relaxed ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Manage interviews, view candidate availability, and coordinate
              with your team efficiently.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className={`flex-1 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-8 py-8 w-full">
          <Scheduling />
        </div>
      </div>
    </div>
  );
}
