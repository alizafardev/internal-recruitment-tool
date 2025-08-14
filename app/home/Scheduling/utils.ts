import { TimeSlot, Candidate, Interviewer } from "../../types";

// Find overlapping time slots between candidate and interviewers
export const findOverlappingSlots = (
  candidateSlots: TimeSlot[],
  interviewerSlots: TimeSlot[]
): TimeSlot[] => {
  const overlapping: TimeSlot[] = [];

  candidateSlots.forEach((candidateSlot) => {
    interviewerSlots.forEach((interviewerSlot) => {
      const candidateStart = new Date(candidateSlot.start);
      const candidateEnd = new Date(candidateSlot.end);
      const interviewerStart = new Date(interviewerSlot.start);
      const interviewerEnd = new Date(interviewerSlot.end);

      if (candidateStart < interviewerEnd && candidateEnd > interviewerStart) {
        const overlapStart = new Date(
          Math.max(candidateStart.getTime(), interviewerStart.getTime())
        );
        const overlapEnd = new Date(
          Math.min(candidateEnd.getTime(), interviewerEnd.getTime())
        );

        overlapping.push({
          start: overlapStart.toISOString(),
          end: overlapEnd.toISOString(),
        });
      }
    });
  });

  return overlapping;
};

// Convert availability to calendar events
export const convertAvailabilityToEvents = (
  availability: TimeSlot[],
  title: string,
  type: "interviewer" | "candidate" | "overlap",
  uniqueId?: string
) => {
  return availability.map((slot, index) => ({
    id: uniqueId ? `${type}-${uniqueId}-${index}` : `${type}-${index}`,
    title,
    start: new Date(slot.start),
    end: new Date(slot.end),
    resource: slot,
    eventType: type,
  }));
};

// Generate all calendar events
export const generateCalendarEvents = (
  selectedCandidate: Candidate | null,
  data: { candidates: Candidate[]; interviewer: Interviewer[] }
) => {
  const interviewerEvents = data.interviewer.flatMap((interviewer: Interviewer) =>
    convertAvailabilityToEvents(
      interviewer.availability,
      `Interviewer: ${interviewer.name}`,
      "interviewer",
      interviewer.id.toString()
    )
  );

  const candidateEvents = selectedCandidate
    ? convertAvailabilityToEvents(
        selectedCandidate.availability,
        `Candidate: ${selectedCandidate.name}`,
        "candidate",
        selectedCandidate.id.toString()
      )
    : [];

  const overlappingEvents = selectedCandidate
    ? findOverlappingSlots(
        selectedCandidate.availability,
        data.interviewer.flatMap((i: Interviewer) => i.availability)
      ).map((slot, index) => ({
        id: `overlap-${selectedCandidate.id}-${index}`,
        title: `Available: ${selectedCandidate.name} + Interviewers`,
        start: new Date(slot.start),
        end: new Date(slot.end),
        resource: slot,
        eventType: "overlap" as const,
      }))
    : [];

  return [...interviewerEvents, ...candidateEvents, ...overlappingEvents];
};
