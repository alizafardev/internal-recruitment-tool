import { Candidate } from "../../types";
import { useAppSelector } from "../../store/hooks";

interface CandidateInfoProps {
  candidate: Candidate;
  onConfirmInterview: () => void;
  onInterviewerChange?: (interviewerId: number) => void;
}

const CandidateInfo = ({
  candidate,
  onConfirmInterview,
  onInterviewerChange,
}: CandidateInfoProps) => {
  const { currentSelectedInterviewer } = useAppSelector(
    (state) => state.scheduling
  );
  const interviewers = useAppSelector((state) => state.db.interviewers);

  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        padding: "15px",
        borderRadius: "8px",
        border: "1px solid #dee2e6",
        marginBottom: "20px",
      }}
    >
      <h3 style={{ margin: "0 0 10px 0", color: "#495057" }}>
        Selected Candidate: {candidate.name}
      </h3>
      <p style={{ margin: "0 0 15px 0", color: "#6c757d" }}>
        Email: {candidate.email}
      </p>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold", marginRight: "10px" }}>
          Select Interviewer:
        </label>
        <select
          onChange={(e) =>
            onInterviewerChange && onInterviewerChange(parseInt(e.target.value))
          }
          value={currentSelectedInterviewer?.id || ""}
          style={{
            padding: "8px 12px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          <option value="">Choose an interviewer...</option>
          {interviewers.map((interviewer) => (
            <option key={interviewer.id} value={interviewer.id}>
              {interviewer.name}
            </option>
          ))}
        </select>
      </div>

      {currentSelectedInterviewer && (
        <p style={{ margin: "0 0 15px 0", color: "#28a745" }}>
          <strong>Selected Interviewer:</strong>{" "}
          {currentSelectedInterviewer.name}
        </p>
      )}

      <button
        onClick={onConfirmInterview}
        disabled={!currentSelectedInterviewer}
        style={{
          backgroundColor: currentSelectedInterviewer ? "#007bff" : "#6c757d",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: currentSelectedInterviewer ? "pointer" : "not-allowed",
          fontSize: "14px",
        }}
      >
        Confirm Interview
      </button>
    </div>
  );
};

export default CandidateInfo;
