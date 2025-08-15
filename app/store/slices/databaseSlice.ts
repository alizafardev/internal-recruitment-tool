import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate, Interviewer } from '../../types';
import { getPopulatedData } from '../services/dataService';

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
      // Use service function to populate data with generated availability
      const populatedData = getPopulatedData();
      
      state.candidates = populatedData.candidates;
      state.interviewers = populatedData.interviewers;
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
