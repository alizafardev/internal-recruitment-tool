"use client";

import { View, Views } from "react-big-calendar";
import { useEffect, useState } from "react";
import { Candidate, Interviewer } from "../../types";
import { generateCalendarEvents } from "./utils";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  setCurrentSelectedCandidate,
  setCurrentSelectedInterviewer,
  addScheduledInterview,
} from "../../store/slices/schedulingSlice";
import {
  loadData,
  updateCandidate,
  updateInterviewer,
} from "../../store/slices/databaseSlice";
import CalendarLegend from "./CalendarLegend";
import CandidateSelector from "./CandidateSelector";
import CandidateInfo from "./CandidateInfo";
import InterviewCalendar from "./InterviewCalendar";
import ScheduledInterview from "./ScheduledInterview";

export default function Scheduling() {
  const dispatch = useAppDispatch();
  const { currentSelectedCandidate, currentSelectedInterviewer } =
    useAppSelector((state) => state.scheduling);
  const { candidates, interviewers, isLoaded, scheduledInterviews } =
    useAppSelector((state) => state.db);

  // Local state for view
  const [currentView, setCurrentView] = useState<View>(Views.WEEK);

  // Load data on component mount
  useEffect(() => {
    if (!isLoaded) {
      dispatch(loadData());
    }
  }, [dispatch, isLoaded]);

  const handleCandidateChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const candidateId = parseInt(event.target.value);
    const candidate = candidates.find((c) => c.id === candidateId);
    if (candidate) {
      dispatch(setCurrentSelectedCandidate(candidate));
    }
  };

  const handleInterviewerChange = (interviewerId: number) => {
    const interviewer = interviewers.find((i) => i.id === interviewerId);
    if (interviewer) {
      dispatch(setCurrentSelectedInterviewer(interviewer));
    }
  };

  const handleConfirmInterview = () => {
    if (currentSelectedCandidate && currentSelectedInterviewer) {
      // Create new interview details
      const newInterview = {
        candidate: currentSelectedCandidate.name,
        interviewer: currentSelectedInterviewer.name,
        date: new Date().toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "2-digit",
        }),
        startTime: "09:00",
        endTime: "09:30",
      };

      // Add the new interview
      dispatch(addScheduledInterview(newInterview));

      // Remove availability slot from candidate
      const updatedCandidate = {
        ...currentSelectedCandidate,
        availability: currentSelectedCandidate.availability.slice(1), // Remove first slot
      };
      dispatch(updateCandidate(updatedCandidate));

      // Remove availability slot from interviewer
      const updatedInterviewer = {
        ...currentSelectedInterviewer,
        availability: currentSelectedInterviewer.availability.slice(1), // Remove first slot
      };
      dispatch(updateInterviewer(updatedInterviewer));

      alert(
        `Interview scheduled for ${currentSelectedCandidate.name} with ${currentSelectedInterviewer.name}`
      );
    } else {
      alert("Please select both a candidate and an interviewer");
    }
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
  };

  // Generate events for calendar display
  const allEvents = currentSelectedCandidate
    ? generateCalendarEvents(currentSelectedCandidate, {
        candidates,
        interviewer: interviewers,
      })
    : [];

  if (!isLoaded) {
    return <div>Loading data...</div>;
  }

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        flexDirection: "row",
        gap: "20px",
      }}
    >
      <InterviewCalendar
        events={allEvents}
        currentView={currentView}
        onViewChange={handleViewChange}
      />

      <div style={{ marginBottom: "30px" }}>
        <h1 style={{ color: "#333", marginBottom: "20px" }}>
          Interview Scheduling
        </h1>

        <CalendarLegend />

        <CandidateSelector
          onCandidateChange={handleCandidateChange}
          onViewChange={handleViewChange}
          currentView={currentView}
          candidates={candidates}
        />

        {currentSelectedCandidate && (
          <CandidateInfo
            candidate={currentSelectedCandidate}
            onConfirmInterview={handleConfirmInterview}
            onInterviewerChange={handleInterviewerChange}
          />
        )}

        {currentSelectedCandidate && (
          <ScheduledInterview candidate={currentSelectedCandidate} />
        )}
      </div>
    </div>
  );
}
