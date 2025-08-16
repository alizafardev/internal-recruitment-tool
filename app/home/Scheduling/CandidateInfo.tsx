import { Candidate, Interviewer } from "../../types";
import { useAppSelector } from "../../store/hooks";
import { useTheme } from "../../contexts/ThemeContext";
import { convertTo12HourFormat } from "./utils";

interface CandidateInfoProps {
  candidate: Candidate;
  onConfirmInterview: () => void;
  onInterviewerChange?: (interviewerId: number) => void;
  selectedTimeSlot?: {
    start: Date;
    end: Date;
    availableInterviewers: Interviewer[];
  } | null;
}

const CandidateInfo = ({
  candidate,
  onConfirmInterview,
  onInterviewerChange,
  selectedTimeSlot,
}: CandidateInfoProps) => {
  const { isDarkMode } = useTheme();
  const { currentSelectedInterviewer } = useAppSelector(
    (state) => state.scheduling
  );

  return (
    <div
      className={`p-4 rounded-lg border mb-5 ${
        isDarkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-gray-50 border-gray-200"
      }`}
    >
      <h3 className={`mb-2 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
        Selected Candidate: {candidate.name}
      </h3>
      <p className={`mb-4 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
        Email: {candidate.email}
      </p>

      {selectedTimeSlot && (
        <div
          className={`mb-4 p-3 rounded-md ${
            isDarkMode
              ? "bg-blue-900/30 border border-blue-700"
              : "bg-blue-50 border border-blue-200"
          }`}
        >
          <p
            className={`mb-3 font-semibold ${
              isDarkMode ? "text-blue-300" : "text-blue-700"
            }`}
          >
            📅 Selected Time Slot:
          </p>
          <p
            className={`mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
          >
            <span className="font-medium">Date:</span>{" "}
            {selectedTimeSlot.start.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p
            className={`mb-4 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
          >
            <span className="font-medium">Time:</span>{" "}
            {convertTo12HourFormat(
              selectedTimeSlot.start.toTimeString().slice(0, 5)
            )}{" "}
            -{" "}
            {convertTo12HourFormat(
              selectedTimeSlot.end.toTimeString().slice(0, 5)
            )}
          </p>

          <div className="mb-4">
            <label
              className={`font-semibold mr-3 ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Select Interviewer:
            </label>
            <select
              onChange={(e) =>
                onInterviewerChange &&
                onInterviewerChange(parseInt(e.target.value))
              }
              value={currentSelectedInterviewer?.id || ""}
              className={`px-3 py-2 rounded-md border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-gray-200"
                  : "bg-white border-gray-300 text-gray-700"
              }`}
            >
              <option value="">Choose an interviewer...</option>
              {selectedTimeSlot.availableInterviewers.map((interviewer) => (
                <option key={interviewer.id} value={interviewer.id}>
                  {interviewer.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <button
        onClick={onConfirmInterview}
        disabled={!selectedTimeSlot || !currentSelectedInterviewer}
        className={`px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${
          selectedTimeSlot && currentSelectedInterviewer
            ? isDarkMode
              ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:scale-105"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:scale-105"
            : isDarkMode
            ? "bg-gray-600 text-gray-400 cursor-not-allowed"
            : "bg-gray-400 text-gray-600 cursor-not-allowed"
        }`}
      >
        Confirm Interview
      </button>
    </div>
  );
};

export default CandidateInfo;
