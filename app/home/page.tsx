"use client";

import { useTheme } from "../contexts/ThemeContext";
import Scheduling from "./Scheduling";

export default function Home() {
  const { isDarkMode } = useTheme();

  return (
    <div className="flex-1">
      {/* Main Content Section */}
      <div className={`${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="w-full p-4">
          <Scheduling />
        </div>
      </div>
    </div>
  );
}
