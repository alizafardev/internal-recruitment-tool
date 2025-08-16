import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "../../../test/testUtility";
import ScheduledInterview from "../Scheduling/ScheduledInterview";

// Mock the Redux store
vi.mock("@/app/store/hooks", () => ({
  useAppSelector: vi.fn(),
}));

// Mock the theme context
vi.mock("@/app/contexts/ThemeContext", () => ({
  useTheme: vi.fn(),
}));

// Mock the utils function
vi.mock("../Scheduling/utils", () => ({
  convertTo12HourFormat: vi.fn((time: string) => {
    if (time === "09:00") return "9:00 AM";
    if (time === "10:00") return "10:00 AM";
    if (time === "14:00") return "2:00 PM";
    if (time === "15:00") return "3:00 PM";
    return time;
  }),
}));

describe("ScheduledInterview", () => {
  const mockUseAppSelector = vi.fn();
  const mockUseTheme = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(mockUseAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: false,
      error: null,
    });
    vi.mocked(mockUseTheme).mockReturnValue({
      isDarkMode: false,
      toggleTheme: vi.fn(),
    });
  });

  it("renders loading state when loading is true", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    const { useTheme } = await import("@/app/contexts/ThemeContext");

    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: true,
      error: null,
    });
    vi.mocked(useTheme).mockReturnValue({
      isDarkMode: false,
      toggleTheme: vi.fn(),
    });

    render(<ScheduledInterview />);

    expect(
      screen.getByText("Loading scheduled interviews...")
    ).toBeInTheDocument();
  });

  it("renders error state when error exists", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    const { useTheme } = await import("@/app/contexts/ThemeContext");

    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: false,
      error: "Failed to load interviews",
    });
    vi.mocked(useTheme).mockReturnValue({
      isDarkMode: false,
      toggleTheme: vi.fn(),
    });

    render(<ScheduledInterview />);

    expect(
      screen.getByText("Error: Failed to load interviews")
    ).toBeInTheDocument();
  });

  it("renders empty state when no interviews", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    const { useTheme } = await import("@/app/contexts/ThemeContext");

    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [],
      loading: false,
      error: null,
    });
    vi.mocked(useTheme).mockReturnValue({
      isDarkMode: false,
      toggleTheme: vi.fn(),
    });

    render(<ScheduledInterview />);

    expect(screen.getByText("📅 Scheduled Interviews")).toBeInTheDocument();
    expect(
      screen.getByText("No interviews scheduled yet!")
    ).toBeInTheDocument();
  });

  it("renders scheduled interviews when they exist", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    const { useTheme } = await import("@/app/contexts/ThemeContext");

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
    vi.mocked(useTheme).mockReturnValue({
      isDarkMode: false,
      toggleTheme: vi.fn(),
    });

    render(<ScheduledInterview />);

    expect(screen.getByText("📅 Scheduled Interviews")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
    expect(screen.getByText("9:00 AM - 10:00 AM")).toBeInTheDocument();
  });

  it("renders multiple scheduled interviews", async () => {
    const { useAppSelector } = await import("@/app/store/hooks");
    const { useTheme } = await import("@/app/contexts/ThemeContext");

    vi.mocked(useAppSelector).mockReturnValue({
      scheduledInterviews: [
        {
          candidate: "John Doe",
          interviewer: "Jane Smith",
          date: "Dec 15",
          startTime: "09:00",
          endTime: "10:00",
        },
        {
          candidate: "Alice Johnson",
          interviewer: "Bob Wilson",
          date: "Dec 16",
          startTime: "14:00",
          endTime: "15:00",
        },
      ],
      loading: false,
      error: null,
    });
    vi.mocked(useTheme).mockReturnValue({
      isDarkMode: false,
      toggleTheme: vi.fn(),
    });

    render(<ScheduledInterview />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Alice Johnson")).toBeInTheDocument();
    expect(screen.getByText("2:00 PM - 3:00 PM")).toBeInTheDocument();
  });
});
