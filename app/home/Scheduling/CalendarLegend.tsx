import { useTheme } from "../../contexts/ThemeContext";

const CalendarLegend = () => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`mb-4 p-3 rounded-lg border ${
        isDarkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-gray-50 border-gray-200"
      }`}
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {/* Row 1, Column 1 */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded"></div>
          <span
            className={`text-xs font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Interviewer Availability
          </span>
        </div>

        {/* Row 1, Column 2 */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-600 rounded"></div>
          <span
            className={`text-xs font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Candidate Availability
          </span>
        </div>

        {/* Row 2, Column 1 */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-600 rounded"></div>
          <span
            className={`text-xs font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Overlapping (Schedulable)
          </span>
        </div>

        {/* Row 2, Column 2 */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded"></div>
          <span
            className={`text-xs font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Scheduled Interviews
          </span>
        </div>
      </div>
    </div>
  );
};

export default CalendarLegend;
