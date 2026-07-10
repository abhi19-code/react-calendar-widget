import { useState } from "react";
import "./App.css";

import Calendar from "./components/Calendar";
import AppointmentList from "./components/AppointmentList";
import AppointmentForm from "./components/AppointmentForm";

import initialAppointments from "./data/appointments";

function App() {
  // Default selected date to match mock appointment data
  const [selectedDate, setSelectedDate] = useState("2026-07-10");

  const [appointments, setAppointments] = useState(initialAppointments);

  return (
    <div className="app">
      <h1>React Calendar Widget for Dentist</h1>

      <div className="container">
        <div className="card">
          <Calendar
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />
        </div>

        <div className="card">
          <AppointmentList
            selectedDate={selectedDate}
            appointments={appointments}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <AppointmentForm
          selectedDate={selectedDate}
          appointments={appointments}
          setAppointments={setAppointments}
        />
      </div>
    </div>
  );
}

export default App;