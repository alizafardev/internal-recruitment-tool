import { Candidate, Interviewer } from '../../types';
import data from './data.json';

// Generate random availability slots for a given date range
export const generateAvailabilitySlots = (maxSlots: number = 10) => {
  const slots = [];
  
  // Set date range: 2 days before today to 2 weeks from today
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 2); // Start from 2 days ago
  
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 14); // 2 weeks from today
  
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    // Skip weekends (Saturday = 6, Sunday = 0)
    if (currentDate.getDay() !== 0 && currentDate.getDay() !== 6) {
      // Generate 1-3 slots per day
      const dailySlots = Math.floor(Math.random() * 3) + 1;
      
      for (let i = 0; i < dailySlots && slots.length < maxSlots; i++) {
        // Random hour between 9 AM and 5 PM
        const hour = Math.floor(Math.random() * 8) + 9; // 9-16 (9 AM to 4 PM)
        const minute = Math.floor(Math.random() * 4) * 15; // 0, 15, 30, 45
        
        const startTime = new Date(currentDate);
        startTime.setHours(hour, minute, 0, 0);
        
        // Random duration: 15, 30, 45, or 60 minutes
        const durations = [15, 30, 45, 60];
        const duration = durations[Math.floor(Math.random() * durations.length)];
        
        const endTime = new Date(startTime);
        endTime.setMinutes(endTime.getMinutes() + duration);
        
        slots.push({
          start: startTime.toISOString(),
          end: endTime.toISOString()
        });
      }
    }
    
    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return slots.slice(0, maxSlots);
};

// Populate candidates with generated availability
export const populateCandidatesData = (): Candidate[] => {
  return data.candidates.map(candidate => ({
    ...candidate,
    availability: generateAvailabilitySlots(8 + Math.floor(Math.random() * 5)) // 8-12 slots
  }));
};

// Populate interviewers with generated availability
export const populateInterviewersData = (): Interviewer[] => {
  return data.interviewer.map(interviewer => ({
    ...interviewer,
    availability: generateAvailabilitySlots(10 + Math.floor(Math.random() * 5)) // 10-14 slots
  }));
};

// Main function to get populated data
export const getPopulatedData = () => {
  return {
    candidates: populateCandidatesData(),
    interviewers: populateInterviewersData()
  };
};
