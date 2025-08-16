import { useTheme } from "../../contexts/ThemeContext";

interface CandidateSelectorProps {
  onCandidateChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  candidates: any[];
  selectedCandidateId?: number | null;
  scheduledInterviews?: Array<{ candidate: string }>;
}

const CandidateSelector = ({
  onCandidateChange,
  candidates,
  selectedCandidateId,
  scheduledInterviews = [],
}: CandidateSelectorProps) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="flex items-center gap-3 mb-3">
      <label
        className={`text-sm font-medium ${
          isDarkMode ? "text-gray-300" : "text-gray-700"
        }`}
      >
        Select Candidate:
      </label>
      <select
        onChange={onCandidateChange}
        value={selectedCandidateId || ""}
        className={`px-2 py-1 rounded border text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors ${
          isDarkMode
            ? "bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400"
            : "bg-white border-gray-300 text-gray-700 placeholder-gray-500"
        }`}
      >
        <option value="">Choose a candidate...</option>
        {candidates.map((candidate) => {
          const hasScheduledInterview = scheduledInterviews.some(
            (interview) => interview.candidate === candidate.name
          );
          return (
            <option
              key={candidate.id}
              value={candidate.id}
              disabled={hasScheduledInterview}
              className={hasScheduledInterview ? "text-gray-400" : ""}
            >
              {candidate.name}{" "}
              {hasScheduledInterview ? "(Interview Scheduled)" : ""}
            </option>
          );
        })}
      </select>
    </div>
  );
};

export default CandidateSelector;
