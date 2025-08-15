import { Interviewer, Candidate } from "./Scheduling";

export type ApiResponse = {
  data: {
    interviewers: Array<Interviewer>;
    candidates: Array<Candidate>;
  };
};
