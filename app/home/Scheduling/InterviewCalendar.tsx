"use client";

import {
  Calendar,
  momentLocalizer,
  View,
  dateFnsLocalizer,
} from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { CalendarEvent } from "../../types";
import { useTheme } from "../../contexts/ThemeContext";
import { useState } from "react";

const localizer = momentLocalizer(moment);

interface InterviewCalendarProps {
  events: CalendarEvent[];
  currentView: View;
  onViewChange: (view: View) => void;
  onEventSelect?: (event: CalendarEvent) => void;
}

const InterviewCalendar = ({
  events,
  currentView,
  onViewChange,
  onEventSelect,
}: InterviewCalendarProps) => {
  const { isDarkMode } = useTheme();
  const [date, setDate] = useState(new Date());

  const eventPropGetter = (event: CalendarEvent) => {
    let style: React.CSSProperties = {};

    switch (event.eventType) {
      case "interviewer":
        style = {
          backgroundColor: "#3174ad",
          borderColor: "#3174ad",
          color: "white",
          borderRadius: "4px",
        };
        break;
      case "candidate":
        style = {
          backgroundColor: "#28a745",
          borderColor: "#28a745",
          color: "white",
          borderRadius: "4px",
        };
        break;
      case "overlap":
        style = {
          backgroundColor: "#dc3545",
          borderColor: "#dc3545",
          color: "white",
          borderRadius: "4px",
          fontWeight: "bold",
        };
        break;
      case "scheduled":
        style = {
          backgroundColor: "#fd7e14",
          borderColor: "#fd7e14",
          color: "white",
          borderRadius: "4px",
          fontWeight: "bold",
        };
        break;
      default:
        style = {
          backgroundColor: "#6c757d",
          borderColor: "#6c757d",
          color: "white",
        };
    }

    return { style };
  };

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  return (
    <div className="h-full w-full overflow-hidden">
      <Calendar
        localizer={localizer}
        events={events}
        defaultView="week"
        view={currentView}
        date={date}
        onNavigate={handleNavigate}
        onView={onViewChange}
        views={["week", "day"]}
        step={30}
        timeslots={2}
        selectable
        min={new Date(0, 0, 0, 8, 0, 0)} // 8:00 AM
        max={new Date(0, 0, 0, 18, 0, 0)} // 6:00 PM
        eventPropGetter={eventPropGetter}
        onSelectEvent={(event) => onEventSelect && onEventSelect(event)}
        onSelectSlot={(slotInfo) => console.log("Selected slot:", slotInfo)}
        style={{
          height: "100%",
          backgroundColor: isDarkMode ? "#1f2937" : "#ffffff",
          color: isDarkMode ? "#f9fafb" : "#111827",
        }}
        className={`${isDarkMode ? "dark" : "light"}`}
        components={{
          toolbar: (props) => (
            <div className={`rbc-toolbar ${isDarkMode ? "dark" : "light"} p-4`}>
              <div className="rbc-btn-group mr-6 ml-4">
                <button
                  type="button"
                  onClick={() => props.onNavigate("PREV")}
                  className={`rbc-btn cursor-pointer ${
                    isDarkMode ? "dark" : "light"
                  }`}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => props.onNavigate("TODAY")}
                  className={`rbc-btn cursor-pointer ${
                    isDarkMode ? "dark" : "light"
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => props.onNavigate("NEXT")}
                  className={`rbc-btn cursor-pointer ${
                    isDarkMode ? "dark" : "light"
                  }`}
                >
                  Next
                </button>
              </div>
              <div className="rbc-toolbar-label mx-8">{props.label}</div>
              <div className="rbc-btn-group ml-6 mr-4">
                <button
                  type="button"
                  onClick={() => props.onView("week")}
                  className={`rbc-btn cursor-pointer ${
                    props.view === "week" ? "rbc-active" : ""
                  } ${isDarkMode ? "dark" : "light"}`}
                >
                  Week
                </button>
                <button
                  type="button"
                  onClick={() => props.onView("day")}
                  className={`rbc-btn cursor-pointer ${
                    props.view === "day" ? "rbc-active" : ""
                  } ${isDarkMode ? "dark" : "light"}`}
                >
                  Day
                </button>
              </div>
            </div>
          ),
        }}
      />
    </div>
  );
};

export default InterviewCalendar;
