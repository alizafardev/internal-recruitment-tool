import { TimeSlot, Candidate, Interviewer } from "../../types";

// Find overlapping time slots between candidate and interviewers with interviewer info
export const findOverlappingSlots = (
  candidateSlots: TimeSlot[],
  interviewers: Interviewer[]
): Array<{ slot: TimeSlot; availableInterviewers: Interviewer[] }> => {
  const overlapping: Array<{ slot: TimeSlot; availableInterviewers: Interviewer[] }> = [];

  candidateSlots.forEach((candidateSlot) => {
    const availableInterviewers: Interviewer[] = [];
    
    interviewers.forEach((interviewer) => {
      interviewer.availability.forEach((interviewerSlot) => {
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

          const overlapSlot = {
            start: overlapStart.toISOString(),
            end: overlapEnd.toISOString(),
          };

          // Check if this overlap already exists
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
        }
      });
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
        data.interviewer
      ).map((overlapData, index) => ({
        id: `overlap-${selectedCandidate.id}-${index}`,
        title: `Available: ${selectedCandidate.name} + ${overlapData.availableInterviewers.length} Interviewer(s)`,
        start: new Date(overlapData.slot.start),
        end: new Date(overlapData.slot.end),
        resource: {
          slot: overlapData.slot,
          availableInterviewers: overlapData.availableInterviewers
        },
        eventType: "overlap" as const,
      }))
    : [];

  return [...interviewerEvents, ...candidateEvents, ...overlappingEvents];
};
