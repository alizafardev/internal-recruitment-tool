"use client";

import { View, Views } from "react-big-calendar";
import { useEffect, useState } from "react";
import { Interviewer, CalendarEvent } from "../../types";
import { generateCalendarEvents } from "./utils";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  setCurrentSelectedCandidate,
  setCurrentSelectedInterviewer,
  addScheduledInterview,
} from "../../store/slices/schedulingSlice";
import { loadData } from "../../store/slices/databaseSlice";
import CalendarLegend from "./CalendarLegend";
import CandidateSelector from "./CandidateSelector";
import CandidateInfo from "./CandidateInfo";
import InterviewCalendar from "./InterviewCalendar";
import ScheduledInterview from "./ScheduledInterview";

export default function Scheduling() {
  const dispatch = useAppDispatch();
  const {
    currentSelectedCandidate,
    currentSelectedInterviewer,
    scheduledInterviews,
  } = useAppSelector((state) => state.scheduling);
  const { candidates, interviewers, isLoaded } = useAppSelector(
    (state) => state.db
  );

  // Local state for view and selected time slot
  const [currentView, setCurrentView] = useState<View>(Views.WEEK);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<{
    start: Date;
    end: Date;
    availableInterviewers: Interviewer[];
  } | null>(null);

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
    if (
      currentSelectedCandidate &&
      currentSelectedInterviewer &&
      selectedTimeSlot
    ) {
      // Create new interview details
      const newInterview = {
        candidate: currentSelectedCandidate.name,
        interviewer: currentSelectedInterviewer.name,
        date: selectedTimeSlot.start.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "2-digit",
        }),
        startTime: selectedTimeSlot.start.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        endTime: selectedTimeSlot.end.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      // Add the new interview
      dispatch(addScheduledInterview(newInterview));

      // Reset selected candidate and interviewer
      dispatch(setCurrentSelectedCandidate(null));
      dispatch(setCurrentSelectedInterviewer(null));

      // Clear selected time slot
      setSelectedTimeSlot(null);

      alert(
        `Interview scheduled for ${currentSelectedCandidate.name} with ${currentSelectedInterviewer.name}`
      );
    } else {
      alert("Please select a candidate, interviewer, and a time slot");
    }
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
  };

  const handleEventSelect = (event: CalendarEvent) => {
    if (
      event.eventType === "overlap" &&
      "availableInterviewers" in event.resource &&
      event.resource.availableInterviewers
    ) {
      setSelectedTimeSlot({
        start: event.start,
        end: event.end,
        availableInterviewers: event.resource.availableInterviewers,
      });
    } else if (event.eventType === "scheduled") {
      // Prevent selection of scheduled interviews
      alert("This time slot is already scheduled for an interview.");
    }
  };

  // Generate events for calendar display
  // Always show interviewer availability and scheduled interviews
  // Only show candidate events and overlaps when a candidate is selected
  const allEvents = generateCalendarEvents(
    currentSelectedCandidate,
    {
      candidates,
      interviewer: interviewers,
    },
    scheduledInterviews
  );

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
        onEventSelect={handleEventSelect}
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
          selectedCandidateId={currentSelectedCandidate?.id || null}
          scheduledInterviews={scheduledInterviews}
        />

        {currentSelectedCandidate && (
          <CandidateInfo
            candidate={currentSelectedCandidate}
            onConfirmInterview={handleConfirmInterview}
            onInterviewerChange={handleInterviewerChange}
            selectedTimeSlot={selectedTimeSlot}
          />
        )}

        <ScheduledInterview />
      </div>
    </div>
  );
}
