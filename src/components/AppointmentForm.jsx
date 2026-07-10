import { useState } from "react";
import sanitize from "../utils/sanitize";

function AppointmentForm({
  selectedDate,
  appointments,
  setAppointments,
}) {
  const [patient, setPatient] = useState("");
  const [time, setTime] = useState("");
  const [treatment, setTreatment] = useState("");

  const [errors, setErrors] = useState({
    patient: false,
    time: false,
    treatment: false,
  });

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {
      patient: patient.trim() === "",
      time: time.trim() === "",
      treatment: treatment.trim() === "",
    };

    setErrors(newErrors);

    if (
      newErrors.patient ||
      newErrors.time ||
      newErrors.treatment
    ) {
      return;
    }

    const newAppointment = {
      patient: sanitize(patient),
      time: sanitize(time),
      treatment: sanitize(treatment),
    };

    setAppointments({
      ...appointments,
      [selectedDate]: [
        ...(appointments[selectedDate] || []),
        newAppointment,
      ],
    });

    console.log(
      "[Analytics] User interacted with React Calendar Widget"
    );

    setPatient("");
    setTime("");
    setTreatment("");
  }

  return (
    <div>
      <h2>Add Appointment</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="patient">
          Patient Name
        </label>

        <input
          id="patient"
          type="text"
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          className={errors.patient ? "error" : ""}
        />

        <label htmlFor="time">
          Appointment Time
        </label>

        <input
          id="time"
          type="text"
          placeholder="10:30 AM"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className={errors.time ? "error" : ""}
        />

        <label htmlFor="treatment">
          Treatment
        </label>

        <input
          id="treatment"
          type="text"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className={errors.treatment ? "error" : ""}
        />

        <button
          aria-label="Add Appointment"
          type="submit"
        >
          Add Appointment
        </button>
      </form>
    </div>
  );
}

export default AppointmentForm;