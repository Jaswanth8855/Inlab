import React, { useState } from "react";

const CalendarWithEvents = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Predefined events
  const events = [
    { date: "2025-10-05", title: "Meeting with Team", description: "Discuss project updates" },
    { date: "2025-10-10", title: "Doctor Appointment", description: "Health check-up at 4 PM" },
    { date: "2025-10-16", title: "Friend's Birthday", description: "Send birthday wishes" },
  ];

  // Get current month
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-indexed
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Handle date click
  const handleDateClick = (day) => {
    const formatted = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(formatted);
  };

  // Get events for selected date
  const selectedEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: "20px" }}>
      <h2>Interactive Calendar - {today.toLocaleString("default", { month: "long" })} {year}</h2>

      {/* Calendar Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "10px",
          justifyItems: "center",
          margin: "20px 0",
        }}
      >
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const formatted = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isSelected = selectedDate === formatted;
          const hasEvent = events.some((event) => event.date === formatted);

          return (
            <div
              key={day}
              onClick={() => handleDateClick(day)}
              style={{
                width: "40px",
                height: "40px",
                lineHeight: "40px",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor: isSelected ? "#4caf50" : hasEvent ? "#ffeb3b" : "#e0e0e0",
                color: isSelected ? "white" : "black",
                fontWeight: hasEvent ? "bold" : "normal",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Event Display */}
      <div style={{ marginTop: "20px" }}>
        {selectedDate ? (
          selectedEvents.length > 0 ? (
            <div>
              <h3>Events on {selectedDate}</h3>
              {selectedEvents.map((event, index) => (
                <div
                  key={index}
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    borderRadius: "8px",
                    margin: "10px auto",
                    width: "60%",
                    backgroundColor: "#f9f9f9",
                  }}
                >
                  <h4>{event.title}</h4>
                  <p>{event.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No events on {selectedDate}</p>
          )
        ) : (
          <p>Select a date to see events.</p>
        )}
      </div>
    </div>
  );
};

export default CalendarWithEvents;
