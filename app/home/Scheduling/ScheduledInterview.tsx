import { useAppSelector } from "@/app/store/hooks";
import { useTheme } from "../../contexts/ThemeContext";
import { convertTo12HourFormat } from "./utils";

const ScheduledInterview = () => {
  const { isDarkMode } = useTheme();
  const { scheduledInterviews, loading, error } = useAppSelector(
    (state) => state.scheduling
  );

  // Debug logging
  console.log("ScheduledInterview component rendered:", {
    scheduledInterviews,
    loading,
    error,
    isDarkMode,
  });

  if (loading) {
    return (
      <div className={`mt-6 p-4 rounded-lg border text-center ${
        isDarkMode 
          ? "text-orange-300 bg-gray-800 border-orange-500/30" 
          : "text-orange-600 bg-orange-50 border-orange-200"
      }`}>
        <div className="text-lg font-medium">Loading scheduled interviews...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`mt-6 p-4 rounded-lg border text-center ${
        isDarkMode 
          ? "text-red-400 bg-gray-800 border-red-500/30" 
          : "text-red-600 bg-red-50 border-red-200"
      }`}>
        <div className="text-lg font-medium">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className={`mt-6 p-4 rounded-lg border ${
      isDarkMode 
        ? "bg-gray-700/50 border-gray-600" 
        : "bg-gray-50/50 border-gray-200"
    }`}>
      <h3
        className={`text-xl font-bold mb-4 pb-2 border-b ${
          isDarkMode 
            ? "text-orange-300 border-orange-500" 
            : "text-orange-600 border-orange-400"
        }`}
      >
        📅 Scheduled Interviews
      </h3>
      {scheduledInterviews.length > 0 ? (
        <div className="space-y-3">
          {scheduledInterviews.map(
            ({ candidate, interviewer, date, startTime, endTime }, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border transition-all duration-200 ease-in-out cursor-pointer ${
                  isDarkMode
                    ? "bg-gray-800 border-orange-500/30 hover:bg-gray-700 hover:border-orange-400 hover:shadow-lg hover:scale-105"
                    : "bg-gray-50 border-orange-200 hover:bg-orange-50 hover:border-orange-300 hover:shadow-md hover:scale-105"
                }`}
              >
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-medium ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Candidate:
                    </span>
                    <span
                      className={`${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {candidate}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-medium ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Interviewer:
                    </span>
                    <span
                      className={`${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {interviewer}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-medium ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Date:
                    </span>
                    <span
                      className={`${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-medium ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Time:
                    </span>
                    <span
                      className={`${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {convertTo12HourFormat(startTime)} -{" "}
                      {convertTo12HourFormat(endTime)}
                    </span>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      ) : (
        <div
          className={`text-center py-6 rounded-lg border ${
            isDarkMode
              ? "text-orange-300 bg-gray-800 border-orange-500/30"
              : "text-orange-600 bg-orange-50 border-orange-200"
          }`}
        >
          <p className="text-lg font-medium">No interviews scheduled yet!</p>
        </div>
      )}
    </div>
  );
};

export default ScheduledInterview;
