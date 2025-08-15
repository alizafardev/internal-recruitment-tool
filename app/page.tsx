"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "./contexts/ThemeContext";
import { ThemeToggle } from "./components/ThemeToggle";

export default function Home() {
  const router = useRouter();
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`h-screen flex flex-col overflow-hidden ${
        isDarkMode ? "dark bg-gray-900" : "bg-gray-50"
      }`}
    >
      {/* Header Section */}
      <header
        className={`p-8 ${
          isDarkMode
            ? "bg-gradient-to-br from-blue-800 to-purple-800"
            : "bg-gradient-to-br from-blue-600 to-green-600"
        } flex-shrink-0`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center relative">
            {/* Theme Toggle Button */}
            <ThemeToggle className="absolute top-0 right-0" />

            <h1 className="text-3xl font-bold text-white mb-4">
              Internal Recruitment Tool
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              Streamline your interview scheduling process with our
              comprehensive recruitment management system. Schedule interviews,
              manage candidate availability, and coordinate with interviewers
              seamlessly.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Section */}
      <main
        className={`flex-1 flex-center p-8 overflow-hidden ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center h-full flex flex-col justify-center">
          <div className="mb-8">
            <h2
              className={`text-2xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-primary"
              }`}
            >
              Welcome to the Internal Recruitment Platform
            </h2>
            <p
              className={`text-base mb-6 max-w-xl mx-auto ${
                isDarkMode ? "text-gray-300" : "text-secondary"
              }`}
            >
              Get started by accessing the scheduling dashboard where you can
              manage interviews, view candidate availability, and coordinate
              with your team.
            </p>
          </div>

          <div className="flex-center gap-4 mb-8">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white hover:text-gray-100 px-8 py-4 text-lg font-semibold rounded-lg cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
              onClick={() => router.push("/home")}
            >
              Start Scheduling
            </button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className={`card card-hover text-center p-4 ${
                isDarkMode ? "bg-gray-800 border-gray-700" : ""
              }`}
            >
              <div className="w-12 h-12 bg-interviewer/10 rounded-full flex-center mx-auto mb-3">
                <span className="text-lg">📅</span>
              </div>
              <h3
                className={`text-lg font-semibold mb-2 ${
                  isDarkMode ? "text-white" : "text-primary"
                }`}
              >
                Smart Scheduling
              </h3>
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-300" : "text-secondary"
                }`}
              >
                Automatically find overlapping availability between candidates
                and interviewers
              </p>
            </div>

            <div
              className={`card card-hover text-center p-4 ${
                isDarkMode ? "bg-gray-800 border-gray-700" : ""
              }`}
            >
              <div className="w-12 h-12 bg-candidate/10 rounded-full flex-center mx-auto mb-3">
                <span className="text-lg">👥</span>
              </div>
              <h3
                className={`text-lg font-semibold mb-2 ${
                  isDarkMode ? "text-white" : "text-primary"
                }`}
              >
                Team Coordination
              </h3>
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-300" : "text-secondary"
                }`}
              >
                Manage multiple interviewers and coordinate schedules
                efficiently
              </p>
            </div>

            <div
              className={`card card-hover text-center p-4 ${
                isDarkMode ? "bg-gray-800 border-gray-700" : ""
              }`}
            >
              <div className="w-12 h-12 bg-overlap/10 rounded-full flex-center mx-auto mb-3">
                <span className="text-lg">📊</span>
              </div>
              <h3
                className={`text-lg font-semibold mb-2 ${
                  isDarkMode ? "text-white" : "text-primary"
                }`}
              >
                Real-time Updates
              </h3>
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-300" : "text-secondary"
                }`}
              >
                Track interview status and availability in real-time
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer
        className={`p-4 border-t flex-shrink-0 ${
          isDarkMode
            ? "bg-gray-800 border-gray-700"
            : "bg-ui-bg-light border-ui-border-light"
        }`}
      >
        <div className="max-w-7xl mx-auto flex-between gap-4">
          <div
            className={`text-xs ${
              isDarkMode ? "text-gray-400" : "text-secondary"
            }`}
          >
            © 2024 Internal Recruitment Tool. All rights reserved.
          </div>

          <div className="flex gap-4">
            <a
              className={`flex items-center gap-2 transition-colors text-xs ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-secondary hover:text-primary"
              }`}
              href="#"
            >
              <Image src="/file.svg" alt="Document" width={12} height={12} />
              Documentation
            </a>
            <a
              className={`flex items-center gap-2 transition-colors text-xs ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-secondary hover:text-primary"
              }`}
              href="#"
            >
              <Image src="/globe.svg" alt="Support" width={12} height={12} />
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
