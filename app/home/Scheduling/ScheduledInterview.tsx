import { useAppSelector } from "@/app/store/hooks";
import { Candidate } from "../../types";

interface ScheduledInterviewProps {
  candidate: Candidate;
}

const ScheduledInterview = ({ candidate }: ScheduledInterviewProps) => {
  const { scheduledInterviews, loading, error } = useAppSelector(
    (state) => state.scheduling
  );

  if (loading) {
    return <div>Loading scheduled interviews...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      {scheduledInterviews.length > 0 ? (
        <>
          {scheduledInterviews.map(
            ({ candidate, interviewer, date, startTime, endTime }, index) => (
              <div
                key={index}
                style={{
                  padding: "15px",
                  margin: "10px 0",
                  backgroundColor: "#f8f9fa",
                  borderRadius: "8px",
                  border: "1px solid #dee2e6",
                  overflowY: "auto",
                }}
              >
                <p>
                  <strong>Candidate:</strong> {candidate}
                </p>
                <p>
                  <strong>Interviewer:</strong> {interviewer}
                </p>
                <p>
                  <strong>Date:</strong> {date}
                </p>
                <p>
                  <strong>Time:</strong> {startTime} - {endTime}
                </p>
              </div>
            )
          )}
        </>
      ) : (
        <p>No interviews scheduled for yet !!!</p>
      )}
    </>
  );
};

export default ScheduledInterview;
