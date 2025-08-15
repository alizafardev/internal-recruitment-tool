const CalendarLegend = () => (
  <div
    style={{
      display: "flex",
      gap: "20px",
      marginBottom: "20px",
      padding: "15px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      border: "1px solid #dee2e6",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          width: "20px",
          height: "20px",
          backgroundColor: "#3174ad",
          borderRadius: "4px",
        }}
      ></div>
      <span>Interviewer Availability</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          width: "20px",
          height: "20px",
          backgroundColor: "#28a745",
          borderRadius: "4px",
        }}
      ></div>
      <span>Candidate Availability</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          width: "20px",
          height: "20px",
          backgroundColor: "#dc3545",
          borderRadius: "4px",
        }}
      ></div>
      <span>Overlapping (Schedulable)</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          width: "20px",
          height: "20px",
          backgroundColor: "#fd7e14",
          borderRadius: "4px",
        }}
      ></div>
      <span>Scheduled Interviews</span>
    </div>
  </div>
);

export default CalendarLegend;
