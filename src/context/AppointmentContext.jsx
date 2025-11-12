import { createContext, useContext, useState } from "react";

const AppointmentContext = createContext();

export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState([]);
  const [toast, setToast] = useState(null);

  const addAppointment = (doctor) => {
    if (appointments.some((a) => a.id === doctor.id)) {
      setToast({ message: `${doctor.name} is already booked.`, type: "warning" });
    } else {
      setAppointments([...appointments, doctor]);
      setToast({
        message: `${doctor.name}'s appointment booked successfully.`,
        type: "success",
      });
    }
    setTimeout(() => setToast(null), 2500);
  };

  const cancelAppointment = (id) => {
    const removed = appointments.find((a) => a.id === id);
    if (removed) {
      setAppointments(appointments.filter((a) => a.id !== id));
      setToast({
        message: `${removed.name}'s appointment cancelled.`,
        type: "error",
      });
      setTimeout(() => setToast(null), 2500);
    }
  };

  return (
    <AppointmentContext.Provider
      value={{ appointments, addAppointment, cancelAppointment, toast, setToast }}
    >
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointments() {
  return useContext(AppointmentContext);
}
