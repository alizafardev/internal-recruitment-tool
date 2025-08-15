// Core scheduling data types
export type TimeSlot = {
  start: string;
  end: string;
};

export type Candidate = {
  id: number;
  name: string;
  email: string;
  availability: Array<TimeSlot>;
};

export type Interviewer = {
  id: number;
  name: string;
  email: string;
  availability: Array<TimeSlot>;
};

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
  | { slot?: TimeSlot; availableInterviewers?: Interviewer[] }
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
  slot: TimeSlot;
  availableInterviewers: Interviewer[];
}

// Data interface for calendar generation
export interface CalendarData {
  candidates: Candidate[];
  interviewer: Interviewer[];
}

// Event overlap check interface
export interface EventTimeRange {
  start: Date;
  end: Date;
}
