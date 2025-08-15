import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate, Interviewer } from '../../types';
import data from '../services/data.json';

export interface ScheduledInterview {
  id: string;
  candidateId: number;
  candidateName: string;
  interviewerId: number;
  interviewerName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DbState {
  candidates: Candidate[];
  interviewers: Interviewer[];
  scheduledInterviews: ScheduledInterview[];
  isLoaded: boolean;
}

const initialState: DbState = {
  candidates: [],
  interviewers: [],
  scheduledInterviews: [],
  isLoaded: false,
};

const databaseSlice = createSlice({
  name: 'db',
  initialState,
  reducers: {
    loadData: (state) => {
      // Filter candidates to only include those with new TimeSlot format
      const validCandidates = data.candidates.filter(candidate => 
        candidate.availability && 
        Array.isArray(candidate.availability) &&
        candidate.availability.length > 0 &&
        typeof candidate.availability[0] === 'object' &&
        'start' in candidate.availability[0]
      ) as Candidate[];
      
      state.candidates = validCandidates;
      state.interviewers = data.interviewer;
      state.isLoaded = true;
    },
    updateCandidate: (state, action: PayloadAction<Candidate>) => {
      const index = state.candidates.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.candidates[index] = action.payload;
      }
    },
    updateInterviewer: (state, action: PayloadAction<Interviewer>) => {
      const index = state.interviewers.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        state.interviewers[index] = action.payload;
      }
    },
    resetData: (state) => {
      state.candidates = [];
      state.interviewers = [];
      state.scheduledInterviews = [];
      state.isLoaded = false;
    },
  },
});

export const {
  loadData,
  updateCandidate,
  updateInterviewer,
  resetData,
} = databaseSlice.actions;

export default databaseSlice.reducer;
