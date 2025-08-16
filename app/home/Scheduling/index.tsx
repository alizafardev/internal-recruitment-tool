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
import { useTheme } from "../../contexts/ThemeContext";
import { toast } from "react-toastify";
import CalendarLegend from "./CalendarLegend";
import CandidateSelector from "./CandidateSelector";
import CandidateInfo from "./CandidateInfo";
import InterviewCalendar from "./InterviewCalendar";
import ScheduledInterview from "./ScheduledInterview";

export default function Scheduling() {
  const dispatch = useAppDispatch();
  const { isDarkMode } = useTheme();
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
      // Check if the selected time slot is in the past
      const now = new Date();
      const selectedStartTime = new Date(selectedTimeSlot.start);

      // If the selected time is in the past, prevent scheduling
      if (selectedStartTime < now) {
        toast.error(
          "Cannot schedule interviews for past dates and times. Please select a future time slot."
        );
        return;
      }

      // Helper function to format time consistently without AM/PM issues
      const formatTime = (date: Date) => {
        const hours = date.getHours();
        const minutes = date.getMinutes();
        return `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}`;
      };

      // Create new interview details
      const newInterview = {
        candidate: currentSelectedCandidate.name,
        interviewer: currentSelectedInterviewer.name,
        date: selectedTimeSlot.start.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "2-digit",
        }),
        startTime: formatTime(selectedTimeSlot.start),
        endTime: formatTime(selectedTimeSlot.end),
      };

      // Add the new interview
      dispatch(addScheduledInterview(newInterview));

      // Reset selected candidate and interviewer
      dispatch(setCurrentSelectedCandidate(null));
      dispatch(setCurrentSelectedInterviewer(null));

      // Clear selected time slot
      setSelectedTimeSlot(null);

      toast.success(
        `Interview scheduled for ${currentSelectedCandidate.name} with ${currentSelectedInterviewer.name}`
      );
    } else {
      toast.warning("Please select a candidate, interviewer, and a time slot");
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
      // Check if the selected time slot is in the past
      const now = new Date();
      if (event.start < now) {
        toast.error(
          "Cannot select past time slots. Please choose a future time slot."
        );
        return;
      }

      setSelectedTimeSlot({
        start: event.start,
        end: event.end,
        availableInterviewers: event.resource.availableInterviewers,
      });
    } else if (event.eventType === "scheduled") {
      // Prevent selection of scheduled interviews
      toast.warning("This time slot is already scheduled for an interview.");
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
    return (
      <div
        className={`flex items-center justify-center h-64 ${
          isDarkMode ? "text-white" : "text-gray-600"
        }`}
      >
        <div className="text-lg">Loading data...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-2 w-full overflow-hidden">
      {/* Interview Calendar - Takes full width on mobile, 2/3 on desktop */}
      <div className="w-full lg:flex-2 min-w-0 h-72 lg:h-screen">
        <div
          className={`h-full rounded-lg border ${
            isDarkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          } shadow-sm overflow-hidden`}
        >
          <InterviewCalendar
            events={allEvents}
            currentView={currentView}
            onViewChange={handleViewChange}
            onEventSelect={handleEventSelect}
          />
        </div>
      </div>

      {/* Interview Scheduling Panel - Takes full width on mobile, 1/3 on desktop */}
      <div className="w-full lg:flex-1 min-w-0 lg:h-screen">
        <div
          className={`h-full p-3 rounded-lg border ${
            isDarkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          } shadow-sm`}
        >
          <h2
            className={`text-lg font-bold mb-2 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Interview Scheduling
          </h2>

          <CalendarLegend />

          <CandidateSelector
            onCandidateChange={handleCandidateChange}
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
    </div>
  );
}
