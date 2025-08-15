import { Candidate, Interviewer } from "../../types";
import { useAppSelector } from "../../store/hooks";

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
  const { currentSelectedInterviewer } = useAppSelector(
    (state) => state.scheduling
  );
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

      {selectedTimeSlot && (
        <div
          style={{
            marginBottom: "15px",
            padding: "10px",
            backgroundColor: "#e3f2fd",
            borderRadius: "4px",
          }}
        >
          <p
            style={{
              margin: "0 0 10px 0",
              color: "#1976d2",
              fontWeight: "bold",
            }}
          >
            📅 Selected Time Slot:
          </p>
          <p style={{ margin: "0 0 5px 0", color: "#424242" }}>
            <strong>Date:</strong>{" "}
            {selectedTimeSlot.start.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p style={{ margin: "0 0 10px 0", color: "#424242" }}>
            <strong>Time:</strong>{" "}
            {selectedTimeSlot.start.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            -{" "}
            {selectedTimeSlot.end.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>
              Select Interviewer:
            </label>
            <select
              onChange={(e) =>
                onInterviewerChange &&
                onInterviewerChange(parseInt(e.target.value))
              }
              value={currentSelectedInterviewer?.id || ""}
              style={{
                padding: "8px 12px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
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
        style={{
          backgroundColor:
            selectedTimeSlot && currentSelectedInterviewer
              ? "#007bff"
              : "#6c757d",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor:
            selectedTimeSlot && currentSelectedInterviewer
              ? "pointer"
              : "not-allowed",
          fontSize: "14px",
        }}
      >
        Confirm Interview
      </button>
    </div>
  );
};

export default CandidateInfo;
