import { useParams } from "react-router-dom";
import doctors from "../data/doctors.json";
import { FaExclamationTriangle } from "react-icons/fa";
import { useAppointments } from "../context/AppointmentContext";
import Toaster from "../components/Toaster";

export default function DoctorDetails() {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id.toString() === id);
  const { addAppointment, toast, setToast } = useAppointments();

  return (
    <div className="px-4 py-10 max-w-5xl mx-auto space-y-10 relative">
      {toast && (
        <Toaster
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Doctor Profile Section */}
      <section className="bg-white rounded-2xl shadow-md p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-black">
          Doctor's Profile Details
        </h1>
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="rounded-xl w-40 md:w-48 mx-auto"
          />
          <div className="flex-1 space-y-3">
            <h2 className="text-2xl font-bold text-black">{doctor.name}</h2>
            <p className="text-gray-600">{doctor.education}</p>
            <p className="text-gray-800">{doctor.speciality}</p>
            <div className="text-gray-500 text-sm">Reg No: {doctor.reg}</div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="bg-white rounded-2xl shadow-md p-8 space-y-6">
        <h2 className="text-2xl font-bold text-black text-center">
          Book an Appointment
        </h2>
        <div className="flex items-center gap-2 bg-yellow-100 rounded-lg p-4 text-gray-800">
          <FaExclamationTriangle className="text-yellow-700" />
          <p className="text-sm">
            Due to high patient volume, we are currently accepting appointments
            for today only.
          </p>
        </div>

        <button
          onClick={() => addAppointment(doctor)}
          className="w-full bg-blue-600 text-white py-3 rounded-full font-medium hover:bg-blue-700 transition duration-300"
        >
          Book Appointment Now
        </button>
      </section>
    </div>
  );
}
