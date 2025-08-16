import { useAppSelector } from "@/app/store/hooks";
import { useTheme } from "../../contexts/ThemeContext";
import { convertTo12HourFormat } from "./utils";

const ScheduledInterview = () => {
  const { isDarkMode } = useTheme();
  const { scheduledInterviews, loading, error } = useAppSelector(
    (state) => state.scheduling
  );

  if (loading) {
    return (
      <div className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
        Loading scheduled interviews...
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  return (
    <div className="mt-4">
      <h3
        className={`text-lg font-semibold mb-3 ${
          isDarkMode ? "text-white" : "text-gray-800"
        }`}
      >
        Scheduled Interviews
      </h3>
      {scheduledInterviews.length > 0 ? (
        <div className="space-y-3">
          {scheduledInterviews.map(
            ({ candidate, interviewer, date, startTime, endTime }, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border transition-all duration-200 ease-in-out cursor-pointer ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 hover:bg-gray-700 hover:shadow-lg hover:scale-105"
                    : "bg-gray-50 border-gray-200 hover:bg-gray-100 hover:shadow-md hover:scale-105"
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
              ? "text-gray-400 bg-gray-800 border-gray-700"
              : "text-gray-500 bg-gray-50 border-gray-200"
          }`}
        >
          <p>No interviews scheduled yet!</p>
        </div>
      )}
    </div>
  );
};

export default ScheduledInterview;
