import { useEffect, useState } from "react";

function AppointmentList({ selectedDate, appointments }) {
  const [loading, setLoading] = useState(true);
  const [appointmentData, setAppointmentData] = useState([]);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setAppointmentData(appointments[selectedDate] || []);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [selectedDate]);

  if (loading) {
    return (
      <div className="loading">
        <h2>Appointments</h2>
        <p>Loading appointments...</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Appointments</h2>

      <p>
        <strong>Date:</strong> {selectedDate}
      </p>

      {appointmentData.length === 0 ? (
        <p className="empty">No appointments found.</p>
      ) : (
        <ul style={{ marginTop: "15px" }}>
          {appointmentData.map((appointment, index) => (
            <li
              key={index}
              style={{
                marginBottom: "15px",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                listStyle: "none",
              }}
            >
              <strong>{appointment.time}</strong>

              <br />

              Patient: {appointment.patient}

              <br />

              Treatment: {appointment.treatment}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AppointmentList;