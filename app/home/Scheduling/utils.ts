import { TimeSlot, Candidate, Interviewer } from "../../types";
import { 
  CalendarEvent, 
  CalendarEventType, 
  CalendarEventResource, 
  ScheduledInterview, 
  OverlappingSlot, 
  CalendarData, 
  EventTimeRange 
} from "./types";

// Helper function to convert 24-hour time to 12-hour format
const convertTo12HourFormat = (time: string): string => {
  if (!time.includes(':')) return time;
  
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const minute = parseInt(minutes);
  
  if (hour >= 12) {
    const pmHour = hour === 12 ? 12 : hour - 12;
    return `${pmHour}:${minutes} PM`;
  } else {
    const amHour = hour === 0 ? 12 : hour;
    return `${amHour}:${minutes} AM`;
  }
};

// Helper function to parse date string
const parseDateString = (date: string): { month: string; day: string } => {
  if (date.includes(',')) {
    // Format: "Wed, Aug 13" or "Mon, Dec 16"
    const [weekday, monthDay] = date.split(', ');
    const [month, day] = monthDay.split(' ');
    return { month, day };
  } else {
    // Format: "Dec 16"
    const [month, day] = date.split(' ');
    return { month, day };
  }
};

// Helper function to parse scheduled interview date and time
const parseScheduledInterviewTime = (date: string, time: string): Date => {
  try {
    const { month, day } = parseDateString(date);
    const currentYear = new Date().getFullYear();
    const timeString = convertTo12HourFormat(time);
    const parsedDate = new Date(`${month} ${day}, ${currentYear} ${timeString}`);
    
    // Validate the parsed date
    if (isNaN(parsedDate.getTime())) {
      return new Date(); // Fallback to current date
    }
    
    return parsedDate;
  } catch (error) {
    return new Date(); // Fallback to current date
  }
};

// Helper function to check if two time slots overlap
const doTimeSlotsOverlap = (slot1: TimeSlot, slot2: TimeSlot): boolean => {
  const start1 = new Date(slot1.start);
  const end1 = new Date(slot1.end);
  const start2 = new Date(slot2.start);
  const end2 = new Date(slot2.end);
  
  return start1 < end2 && end1 > start2;
};

// Helper function to calculate overlap between two time slots
const calculateOverlap = (slot1: TimeSlot, slot2: TimeSlot): TimeSlot => {
  const start1 = new Date(slot1.start);
  const end1 = new Date(slot1.end);
  const start2 = new Date(slot2.start);
  const end2 = new Date(slot2.end);
  
  const overlapStart = new Date(Math.max(start1.getTime(), start2.getTime()));
  const overlapEnd = new Date(Math.min(end1.getTime(), end2.getTime()));
  
  return {
    start: overlapStart.toISOString(),
    end: overlapEnd.toISOString(),
  };
};

// Helper function to find existing overlap or create new one
const findOrCreateOverlap = (
  overlapping: OverlappingSlot[],
  overlapSlot: TimeSlot,
  interviewer: Interviewer
): void => {
  const existingOverlap = overlapping.find(
    (item) => 
      item.slot.start === overlapSlot.start && 
      item.slot.end === overlapSlot.end
  );

  if (existingOverlap) {
    if (!existingOverlap.availableInterviewers.find(i => i.id === interviewer.id)) {
      existingOverlap.availableInterviewers.push(interviewer);
    }
  } else {
    overlapping.push({
      slot: overlapSlot,
      availableInterviewers: [interviewer]
    });
  }
};

// Find overlapping time slots between candidate and interviewers with interviewer info
export const findOverlappingSlots = (
  candidateSlots: TimeSlot[],
  interviewers: Interviewer[]
): OverlappingSlot[] => {
  const overlapping: OverlappingSlot[] = [];

  candidateSlots.forEach((candidateSlot) => {
    interviewers.forEach((interviewer) => {
      interviewer.availability.forEach((interviewerSlot) => {
        if (doTimeSlotsOverlap(candidateSlot, interviewerSlot)) {
          const overlapSlot = calculateOverlap(candidateSlot, interviewerSlot);
          findOrCreateOverlap(overlapping, overlapSlot, interviewer);
        }
      });
    });
  });

  return overlapping;
};

// Helper function to create calendar event
const createCalendarEvent = (
  slot: TimeSlot,
  title: string,
  type: CalendarEventType,
  uniqueId?: string,
  index: number = 0,
  resource?: CalendarEventResource
): CalendarEvent => ({
  id: uniqueId ? `${type}-${uniqueId}-${index}` : `${type}-${index}`,
  title,
  start: new Date(slot.start),
  end: new Date(slot.end),
  resource: resource || { slot },
  eventType: type,
});

// Convert availability to calendar events
export const convertAvailabilityToEvents = (
  availability: TimeSlot[],
  title: string,
  type: CalendarEventType,
  uniqueId?: string
): CalendarEvent[] => {
  return availability.map((slot, index) => 
    createCalendarEvent(slot, title, type, uniqueId, index)
  );
};

// Helper function to check if event overlaps with scheduled interview
const eventOverlapsWithScheduledInterview = (
  event: EventTimeRange,
  scheduledInterview: ScheduledInterview
): boolean => {
  const scheduledStart = parseScheduledInterviewTime(scheduledInterview.date, scheduledInterview.startTime);
  const scheduledEnd = parseScheduledInterviewTime(scheduledInterview.date, scheduledInterview.endTime);
  
  return event.start < scheduledEnd && event.end > scheduledStart;
};

// Helper function to check if interviewer event should be filtered
const shouldFilterInterviewerEvent = (
  event: CalendarEvent,
  interviewer: Interviewer,
  scheduledInterviews: ScheduledInterview[]
): boolean => {
  return scheduledInterviews.some((scheduledInterview) => {
    // Only filter if the scheduled interview involves this specific interviewer
    if (scheduledInterview.interviewer !== interviewer.name) return false;
    
    return eventOverlapsWithScheduledInterview(event, scheduledInterview);
  });
};

// Helper function to filter interviewer events based on scheduled interviews
const filterInterviewerEvents = (
  events: ReturnType<typeof convertAvailabilityToEvents>,
  interviewer: Interviewer,
  scheduledInterviews?: ScheduledInterview[]
): CalendarEvent[] => {
  if (!scheduledInterviews) return events;
  
  return events.filter((event) => !shouldFilterInterviewerEvent(event, interviewer, scheduledInterviews));
};

// Helper function to check if overlapping slot should be filtered
const shouldFilterOverlappingSlot = (
  overlapData: OverlappingSlot,
  scheduledInterviews: ScheduledInterview[]
): boolean => {
  const overlapStart = new Date(overlapData.slot.start);
  const overlapEnd = new Date(overlapData.slot.end);
  
  return scheduledInterviews.some((scheduledInterview) => {
    const hasTimeOverlap = eventOverlapsWithScheduledInterview(
      { start: overlapStart, end: overlapEnd },
      scheduledInterview
    );
    
    // Also check if the scheduled interview involves any of the available interviewers
    const involvesAvailableInterviewer = overlapData.availableInterviewers.some(
      interviewer => interviewer.name === scheduledInterview.interviewer
    );
    
    // Filter out if there's time overlap AND the scheduled interview involves an available interviewer
    return hasTimeOverlap && involvesAvailableInterviewer;
  });
};

// Helper function to filter overlapping events based on scheduled interviews
const filterOverlappingEvents = (
  overlappingSlots: OverlappingSlot[],
  selectedCandidate: Candidate,
  scheduledInterviews?: ScheduledInterview[]
): OverlappingSlot[] => {
  if (!scheduledInterviews) return overlappingSlots;
  
  return overlappingSlots.filter((overlapData) => !shouldFilterOverlappingSlot(overlapData, scheduledInterviews));
};

// Helper function to generate events for a single interviewer
const generateInterviewerEventsForInterviewer = (
  interviewer: Interviewer,
  scheduledInterviews?: ScheduledInterview[]
): CalendarEvent[] => {
  const events = convertAvailabilityToEvents(
    interviewer.availability,
    `Interviewer: ${interviewer.name}`,
    "interviewer",
    interviewer.id.toString()
  );
  
  return filterInterviewerEvents(events, interviewer, scheduledInterviews);
};

// Helper function to generate interviewer events
const generateInterviewerEvents = (
  interviewers: Interviewer[],
  scheduledInterviews?: ScheduledInterview[]
): CalendarEvent[] => {
  return interviewers.flatMap((interviewer: Interviewer) => 
    generateInterviewerEventsForInterviewer(interviewer, scheduledInterviews)
  );
};

// Helper function to generate candidate events
const generateCandidateEvents = (selectedCandidate: Candidate | null): CalendarEvent[] => {
  if (!selectedCandidate) return [];
  
  return convertAvailabilityToEvents(
    selectedCandidate.availability,
    `Candidate: ${selectedCandidate.name}`,
    "candidate",
    selectedCandidate.id.toString()
  );
};

// Helper function to create overlapping event from overlap data
const createOverlappingEvent = (
  overlapData: OverlappingSlot,
  selectedCandidate: Candidate,
  index: number
): CalendarEvent => {
  return createCalendarEvent(
    overlapData.slot,
    `Available: ${selectedCandidate.name} + ${overlapData.availableInterviewers.length} Interviewer(s)`,
    "overlap",
    selectedCandidate.id.toString(),
    index,
    {
      slot: overlapData.slot,
      availableInterviewers: overlapData.availableInterviewers
    }
  );
};

// Helper function to generate overlapping events
const generateOverlappingEvents = (
  selectedCandidate: Candidate | null,
  interviewers: Interviewer[],
  scheduledInterviews?: ScheduledInterview[]
): CalendarEvent[] => {
  if (!selectedCandidate) return [];
  
  const overlappingSlots = findOverlappingSlots(selectedCandidate.availability, interviewers);
  const filteredOverlappingSlots = filterOverlappingEvents(overlappingSlots, selectedCandidate, scheduledInterviews);
  
  return filteredOverlappingSlots.map((overlapData, index) => 
    createOverlappingEvent(overlapData, selectedCandidate, index)
  );
};

// Helper function to create scheduled event from interview data
const createScheduledEvent = (
  interview: ScheduledInterview,
  index: number
): CalendarEvent => {
  const startDateTime = parseScheduledInterviewTime(interview.date, interview.startTime);
  const endDateTime = parseScheduledInterviewTime(interview.date, interview.endTime);
  
  return createCalendarEvent(
    { start: startDateTime.toISOString(), end: endDateTime.toISOString() },
    `Scheduled: ${interview.candidate} with ${interview.interviewer}`,
    "scheduled",
    undefined,
    index,
    interview
  );
};

// Helper function to generate scheduled events
const generateScheduledEvents = (
  scheduledInterviews?: ScheduledInterview[]
): CalendarEvent[] => {
  if (!scheduledInterviews) return [];
  
  return scheduledInterviews.map((interview, index) => createScheduledEvent(interview, index));
};

// Generate all calendar events
export const generateCalendarEvents = (
  selectedCandidate: Candidate | null,
  data: CalendarData,
  scheduledInterviews?: ScheduledInterview[]
): CalendarEvent[] => {
  const interviewerEvents = generateInterviewerEvents(data.interviewer, scheduledInterviews);
  const candidateEvents = generateCandidateEvents(selectedCandidate);
  const overlappingEvents = generateOverlappingEvents(selectedCandidate, data.interviewer, scheduledInterviews);
  const scheduledEvents = generateScheduledEvents(scheduledInterviews);

  return [...interviewerEvents, ...candidateEvents, ...overlappingEvents, ...scheduledEvents];
};
