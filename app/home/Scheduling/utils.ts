import { TimeSlot } from "../../types";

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
  type: "interviewer" | "candidate" | "overlap"
) => {
  return availability.map((slot, index) => ({
    id: `${type}-${index}`,
    title,
    start: new Date(slot.start),
    end: new Date(slot.end),
    resource: slot,
    eventType: type,
  }));
};

// Generate all calendar events
export const generateCalendarEvents = (selectedCandidate: any, data: any) => {
  const interviewerEvents = data.interviewer.flatMap((interviewer: any) =>
    convertAvailabilityToEvents(
      interviewer.availability,
      `Interviewer: ${interviewer.name}`,
      "interviewer"
    )
  );

  const candidateEvents = selectedCandidate
    ? convertAvailabilityToEvents(
        selectedCandidate.availability,
        `Candidate: ${selectedCandidate.name}`,
        "candidate"
      )
    : [];

  const overlappingEvents = selectedCandidate
    ? findOverlappingSlots(
        selectedCandidate.availability,
        data.interviewer.flatMap((i: any) => i.availability)
      ).map((slot, index) => ({
        id: `overlap-${index}`,
        title: `Available: ${selectedCandidate.name} + Interviewers`,
        start: new Date(slot.start),
        end: new Date(slot.end),
        resource: slot,
        eventType: "overlap" as const,
      }))
    : [];

  return [...interviewerEvents, ...candidateEvents, ...overlappingEvents];
};
