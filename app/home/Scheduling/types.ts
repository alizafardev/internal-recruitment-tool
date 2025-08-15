import { Interviewer } from "../../types";

// Calendar event types
export type CalendarEventType = "interviewer" | "candidate" | "overlap" | "scheduled";

// Calendar event interface
export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: CalendarEventResource;
  eventType: CalendarEventType;
}

// Calendar event resource types
export type CalendarEventResource = 
  | { slot?: { start: string; end: string }; availableInterviewers?: Interviewer[] }
  | { candidate: string; interviewer: string; date: string; startTime: string; endTime: string };

// Scheduled interview interface
export interface ScheduledInterview {
  candidate: string;
  interviewer: string;
  date: string;
  startTime: string;
  endTime: string;
}

// Overlapping slot interface
export interface OverlappingSlot {
  slot: { start: string; end: string };
  availableInterviewers: Interviewer[];
}

// Data interface for calendar generation
export interface CalendarData {
  candidates: any[];
  interviewer: Interviewer[];
}

// Event overlap check interface
export interface EventTimeRange {
  start: Date;
  end: Date;
}
