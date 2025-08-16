import { describe, it, expect, vi } from "vitest";
import { render, screen } from "../../../test/testUtility";
import ScheduledInterview from "../Scheduling/ScheduledInterview";

// Mock the Redux store
vi.mock("@/app/store/hooks", () => ({
  useAppSelector: vi.fn(),
}));

// Mock the theme context
vi.mock("@/app/contexts/ThemeContext", () => ({
  useTheme: () => ({ isDarkMode: false }),
}));

describe("ScheduledInterview", () => {
  it("renders loading state when loading is true", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: true,
      error: null,
    });

    render(<ScheduledInterview />);

    expect(
      screen.getByText("Loading scheduled interviews...")
    ).toBeInTheDocument();
  });

  it("renders error state when error exists", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: false,
      error: "Failed to load interviews",
    });

    render(<ScheduledInterview />);

    expect(
      screen.getByText("Error: Failed to load interviews")
    ).toBeInTheDocument();
  });

  it("renders empty state when no interviews", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: false,
      error: null,
    });

    render(<ScheduledInterview />);

    expect(screen.getByText("Scheduled Interviews")).toBeInTheDocument();
    expect(
      screen.getByText("No interviews scheduled yet!")
    ).toBeInTheDocument();
  });

  it("renders scheduled interviews when they exist", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [
        {
          candidate: "John Doe",
          interviewer: "Jane Smith",
          date: "Dec 15",
          startTime: "09:00",
          endTime: "10:00",
        },
      ],
      loading: false,
      error: null,
    });

    render(<ScheduledInterview />);

    expect(screen.getByText("Scheduled Interviews")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
    expect(screen.getByText("Dec 15")).toBeInTheDocument();
    expect(screen.getByText("9:00 AM - 10:00 AM")).toBeInTheDocument();
  });
});
