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

// Currently it is similar to Candidate, but in the future it could be different
export type Interviewer = {
  id: number;
  name: string;
  email: string;
  availability: Array<TimeSlot>;
};

export type ApiResponse = {
  data: {
    interviewers: Array<Interviewer>;
    candidates: Array<Candidate>;
  };
};
