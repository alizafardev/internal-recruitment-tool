import { View, Views } from "react-big-calendar";

interface CandidateSelectorProps {
  onCandidateChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onViewChange: (view: View) => void;
  currentView: View;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  candidates: any[];
}

const CandidateSelector = ({
  onCandidateChange,
  onViewChange,
  currentView,
  candidates,
}: CandidateSelectorProps) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",
      marginBottom: "20px",
    }}
  >
    <label style={{ fontWeight: "bold" }}>Select Candidate:</label>
    <select
      onChange={onCandidateChange}
      style={{
        padding: "8px 12px",
        borderRadius: "4px",
        border: "1px solid #ccc",
      }}
    >
      <option value="">Choose a candidate...</option>
      {candidates.map((candidate) => (
        <option key={candidate.id} value={candidate.id}>
          {candidate.name}
        </option>
      ))}
    </select>

    <label style={{ fontWeight: "bold", marginLeft: "20px" }}>View:</label>
    <select
      value={currentView}
      onChange={(e) => onViewChange(e.target.value as View)}
      style={{
        padding: "8px 12px",
        borderRadius: "4px",
        border: "1px solid #ccc",
      }}
    >
      <option value={Views.WEEK}>Weekly</option>
      <option value={Views.DAY}>Daily</option>
    </select>
  </div>
);

export default CandidateSelector;
