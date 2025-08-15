import { useTheme } from "../../contexts/ThemeContext";

const CalendarLegend = () => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`flex gap-5 mb-5 p-4 rounded-lg border ${
        isDarkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-gray-50 border-gray-200"
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-blue-600 rounded"></div>
        <span
          className={`text-sm font-medium ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Interviewer Availability
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-green-600 rounded"></div>
        <span
          className={`text-sm font-medium ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Candidate Availability
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-red-600 rounded"></div>
        <span
          className={`text-sm font-medium ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Overlapping (Schedulable)
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-orange-500 rounded"></div>
        <span
          className={`text-sm font-medium ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Scheduled Interviews
        </span>
      </div>
    </div>
  );
};

export default CalendarLegend;
