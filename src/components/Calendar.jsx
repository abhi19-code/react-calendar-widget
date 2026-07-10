import { useState, useEffect } from "react";

function Calendar({ selectedDate, setSelectedDate }) {
  const today = new Date();
  const initialDate = new Date(selectedDate);

  const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth());
  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
  const [days, setDays] = useState([]);

  useEffect(() => {
    generateCalendar(currentMonth, currentYear);
  }, [currentMonth, currentYear]);

  useEffect(() => {
    const date = new Date(selectedDate);
    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
  }, [selectedDate]);

  function generateCalendar(month, year) {
    const totalDays = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    const calendar = [];

    for (let i = 0; i < firstDay; i++) {
      calendar.push(null);
    }

    for (let i = 1; i <= totalDays; i++) {
      calendar.push(i);
    }

    setDays(calendar);
  }

  function previousMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  }

  function nextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  }

  function selectDate(day) {
    if (!day) return;

    const month = String(currentMonth + 1).padStart(2, "0");
    const date = String(day).padStart(2, "0");

    setSelectedDate(`${currentYear}-${month}-${date}`);
  }

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div>
      <h2>Calendar</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "15px 0",
        }}
      >
        <button aria-label="Previous Month" onClick={previousMonth}>
          ◀
        </button>

        <strong>
          {months[currentMonth]} {currentYear}
        </strong>

        <button aria-label="Next Month" onClick={nextMonth}>
          ▶
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "8px",
        }}
      >
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <strong
            key={day}
            style={{ textAlign: "center" }}
          >
            {day}
          </strong>
        ))}

        {days.map((day, index) => {
          const isToday =
            day &&
            day === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear();

          const fullDate = day
            ? `${currentYear}-${String(currentMonth + 1).padStart(
                2,
                "0"
              )}-${String(day).padStart(2, "0")}`
            : "";

          const isSelected = selectedDate === fullDate;

          return (
            <button
              key={index}
              onClick={() => selectDate(day)}
              disabled={!day}
              style={{
                height: "40px",
                background: isSelected
                  ? "#1976d2"
                  : isToday
                  ? "#90ee90"
                  : "#ffffff",
                color: isSelected ? "#ffffff" : "#000000",
                border: "1px solid #cccccc",
                borderRadius: "5px",
                cursor: day ? "pointer" : "default",
              }}
            >
              {day || ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;