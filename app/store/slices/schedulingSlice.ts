import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate, Interviewer } from '../../types';

export interface ScheduledInterview {
  candidate: string;
  interviewer: string;
  date: string;
  startTime: string;
  endTime: string;
}

export interface SchedulingState {
  currentSelectedCandidate: Candidate | null;
  currentSelectedInterviewer: Interviewer | null;
  scheduledInterviews: ScheduledInterview[];
  loading: boolean;
  error: string | null;
}

const initialState: SchedulingState = {
  currentSelectedCandidate: null,
  currentSelectedInterviewer: null,
  scheduledInterviews: [],
  loading: false,
  error: null,
};

const schedulingSlice = createSlice({
  name: 'scheduling',
  initialState,
  reducers: {
    setCurrentSelectedCandidate: (state, action: PayloadAction<Candidate | null>) => {
      state.currentSelectedCandidate = action.payload;
    },
    setCurrentSelectedInterviewer: (state, action: PayloadAction<Interviewer | null>) => {
      state.currentSelectedInterviewer = action.payload;
    },
    addScheduledInterview: (state, action: PayloadAction<ScheduledInterview>) => {
      state.scheduledInterviews.push(action.payload);
    },
  },
});

export const {
  setCurrentSelectedCandidate,
  setCurrentSelectedInterviewer,
  addScheduledInterview,
} = schedulingSlice.actions;

export default schedulingSlice.reducer;
