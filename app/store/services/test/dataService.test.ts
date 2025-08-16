import { describe, it, expect, beforeEach } from "vitest";
import { getPopulatedData, generateAvailabilitySlots, populateCandidatesData, populateInterviewersData } from "../dataService";

describe("dataService", () => {
  describe("getPopulatedData", () => {
    it("should return populated data", () => {
      const data = getPopulatedData();
      
      // Check structure
      expect(data).toHaveProperty('candidates');
      expect(data).toHaveProperty('interviewers');
      
      // Check if arrays are populated
      expect(Array.isArray(data.candidates)).toBe(true);
      expect(Array.isArray(data.interviewers)).toBe(true);
      expect(data.candidates.length).toBeGreaterThan(0);
      expect(data.interviewers.length).toBeGreaterThan(0);
    });
  });

  describe("generateAvailabilitySlots", () => {
    it("should return an array of availability slots", () => {
      const slots = generateAvailabilitySlots(5);
      
      // Check basic structure
      expect(Array.isArray(slots)).toBe(true);
      expect(slots.length).toBeLessThanOrEqual(5);
      
      // Check each slot structure
      slots.forEach(slot => {
        expect(slot).toHaveProperty('start');
        expect(slot).toHaveProperty('end');
        expect(typeof slot.start).toBe('string');
        expect(typeof slot.end).toBe('string');
        
        // Check if dates are valid ISO strings
        expect(() => new Date(slot.start)).not.toThrow();
        expect(() => new Date(slot.end)).not.toThrow();
      });
    });

    it("should respect maxSlots parameter", () => {
      const slots = generateAvailabilitySlots(3);
      expect(slots.length).toBeLessThanOrEqual(3);
      
      const slots10 = generateAvailabilitySlots(10);
      expect(slots10.length).toBeLessThanOrEqual(10);
    });

    it("should generate slots only on weekdays", () => {
      const slots = generateAvailabilitySlots(20);
      
      slots.forEach(slot => {
        const startDate = new Date(slot.start);
        const dayOfWeek = startDate.getDay();
        
        // 0 = Sunday, 6 = Saturday
        expect(dayOfWeek).not.toBe(0);
        expect(dayOfWeek).not.toBe(6);
      });
    });

    it("should generate slots within business hours (9 AM - 4 PM)", () => {
      const slots = generateAvailabilitySlots(20);
      
      slots.forEach(slot => {
        const startDate = new Date(slot.start);
        const hour = startDate.getHours();
        
        // Should be between 9 AM (9) and 4 PM (16)
        expect(hour).toBeGreaterThanOrEqual(9);
        expect(hour).toBeLessThanOrEqual(16);
      });
    });

    it("should generate slots with valid durations", () => {
      const slots = generateAvailabilitySlots(20);
      const validDurations = [15, 30, 45, 60];
      
      slots.forEach(slot => {
        const startDate = new Date(slot.start);
        const endDate = new Date(slot.end);
        const durationMinutes = (endDate.getTime() - startDate.getTime()) / (1000 * 60);
        
        expect(validDurations).toContain(durationMinutes);
      });
    });

    it("should generate slots with minutes in 15-minute intervals", () => {
      const slots = generateAvailabilitySlots(20);
      
      slots.forEach(slot => {
        const startDate = new Date(slot.start);
        const minutes = startDate.getMinutes();
        
        // Should be 0, 15, 30, or 45
        expect([0, 15, 30, 45]).toContain(minutes);
      });
    });

    it("should return empty array when maxSlots is 0", () => {
      const slots = generateAvailabilitySlots(0);
      expect(slots).toEqual([]);
    });

    it("should handle negative maxSlots gracefully", () => {
      const slots = generateAvailabilitySlots(-5);
      expect(slots).toEqual([]);
    });
  });

  describe("populateCandidatesData", () => {
    it("should return an array of candidates", () => {
      const candidates = populateCandidatesData();
      
      expect(Array.isArray(candidates)).toBe(true);
      expect(candidates.length).toBeGreaterThan(0);
    });

    it("should preserve original candidate data", () => {
      const candidates = populateCandidatesData();
      
      candidates.forEach(candidate => {
        expect(candidate).toHaveProperty('id');
        expect(candidate).toHaveProperty('name');
        expect(candidate).toHaveProperty('email');
        expect(candidate).toHaveProperty('availability');
        
        expect(typeof candidate.id).toBe('number');
        expect(typeof candidate.name).toBe('string');
        expect(typeof candidate.email).toBe('string');
        expect(Array.isArray(candidate.availability)).toBe(true);
      });
    });

    it("should add availability slots to each candidate", () => {
      const candidates = populateCandidatesData();
      
      candidates.forEach(candidate => {
        expect(candidate.availability.length).toBeGreaterThanOrEqual(8);
        expect(candidate.availability.length).toBeLessThanOrEqual(12);
        
        // Check availability slot structure
        candidate.availability.forEach(slot => {
          expect(slot).toHaveProperty('start');
          expect(slot).toHaveProperty('end');
          expect(typeof slot.start).toBe('string');
          expect(typeof slot.end).toBe('string');
        });
      });
    });

    it("should maintain unique IDs for candidates", () => {
      const candidates = populateCandidatesData();
      const ids = candidates.map(c => c.id);
      const uniqueIds = new Set(ids);
      
      expect(uniqueIds.size).toBe(candidates.length);
    });
  });

  describe("populateInterviewersData", () => {
    it("should return an array of interviewers", () => {
      const interviewers = populateInterviewersData();
      
      expect(Array.isArray(interviewers)).toBe(true);
      expect(interviewers.length).toBeGreaterThan(0);
    });

    it("should preserve original interviewer data", () => {
      const interviewers = populateInterviewersData();
      
      interviewers.forEach(interviewer => {
        expect(interviewer).toHaveProperty('id');
        expect(interviewer).toHaveProperty('name');
        expect(interviewer).toHaveProperty('email');
        expect(interviewer).toHaveProperty('availability');
        
        expect(typeof interviewer.id).toBe('number');
        expect(typeof interviewer.name).toBe('string');
        expect(typeof interviewer.email).toBe('string');
        expect(Array.isArray(interviewer.availability)).toBe(true);
      });
    });

    it("should add availability slots to each interviewer", () => {
      const interviewers = populateInterviewersData();
      
      interviewers.forEach(interviewer => {
        expect(interviewer.availability.length).toBeGreaterThanOrEqual(10);
        expect(interviewer.availability.length).toBeLessThanOrEqual(14);
        
        // Check availability slot structure
        interviewer.availability.forEach(slot => {
          expect(slot).toHaveProperty('start');
          expect(slot).toHaveProperty('end');
          expect(typeof slot.start).toBe('string');
          expect(typeof slot.end).toBe('string');
        });
      });
    });

    it("should maintain unique IDs for interviewers", () => {
      const interviewers = populateInterviewersData();
      const ids = interviewers.map(i => i.id);
      const uniqueIds = new Set(ids);
      
      expect(uniqueIds.size).toBe(interviewers.length);
    });
  });

  describe("integration tests", () => {
    it("should generate consistent data across multiple calls", () => {
      const data1 = getPopulatedData();
      const data2 = getPopulatedData();
      
      // Check structure consistency
      expect(data1).toHaveProperty('candidates');
      expect(data1).toHaveProperty('interviewers');
      expect(data2).toHaveProperty('candidates');
      expect(data2).toHaveProperty('interviewers');
      
      // Check array lengths are consistent
      expect(data1.candidates.length).toBe(data2.candidates.length);
      expect(data1.interviewers.length).toBe(data2.interviewers.length);
    });

    it("should generate slots within valid date range", () => {
      const slots = generateAvailabilitySlots(50);
      const now = new Date();
      const twoDaysAgo = new Date(now);
      twoDaysAgo.setDate(now.getDate() - 2);
      const twoWeeksFromNow = new Date(now);
      twoWeeksFromNow.setDate(now.getDate() + 14);
      
      // Allow for some flexibility in the date range due to time generation
      const bufferMs = 24 * 60 * 60 * 1000; // 1 day buffer
      const minDate = twoDaysAgo.getTime() - bufferMs;
      const maxDate = twoWeeksFromNow.getTime() + bufferMs;
      
      slots.forEach(slot => {
        const slotDate = new Date(slot.start);
        const slotTime = slotDate.getTime();
        
        expect(slotTime).toBeGreaterThanOrEqual(minDate);
        expect(slotTime).toBeLessThanOrEqual(maxDate);
      });
    });
  });
});