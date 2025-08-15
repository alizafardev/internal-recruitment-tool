import { Calendar, momentLocalizer, View } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { CalendarEvent } from "../../types";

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

  return (
    <div
      style={{
        height: "700px",
        border: "1px solid #dee2e6",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <Calendar
        localizer={localizer}
        events={events}
        defaultView="week"
        view={currentView}
        onView={onViewChange}
        views={["week", "day"]}
        step={30}
        timeslots={2}
        selectable
        eventPropGetter={eventPropGetter}
        onSelectEvent={(event) => onEventSelect && onEventSelect(event)}
        onSelectSlot={(slotInfo) => console.log("Selected slot:", slotInfo)}
        style={{ height: "100%" }}
      />
    </div>
  );
};

export default InterviewCalendar;
