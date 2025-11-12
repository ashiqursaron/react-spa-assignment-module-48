import Toaster from "../components/Toaster";
import { useAppointments } from "../context/AppointmentContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MyBookings() {
  const { appointments, cancelAppointment, toast, setToast } = useAppointments();

  const chartData =
  appointments.length > 0
    ? appointments.map((a) => ({
        name: a.name,
        value: a.fee || 1000 + Math.floor(Math.random() * 300),
      }))
    : [{ name: "", value: 0 }]; // single empty point to keep axes and grid



  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      {toast && (
        <Toaster
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Chart Section */}
      <section className="bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-black mb-4">
          Doctor Availability Overview
        </h2>
        <div className="w-full h-72">
          <ResponsiveContainer>
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                radius={[10, 10, 0, 0]}
                fill="url(#colorBlue)"
              />
              <defs>
                <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9} />
                  <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.4} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Appointments List */}
      <section className="bg-white rounded-2xl shadow-md p-8 space-y-6">
        <h2 className="text-2xl font-bold text-black text-center">
          My Today Appointments
        </h2>
        {appointments.length === 0 ? (
          <p className="text-center text-gray-500">No appointments booked yet.</p>
        ) : (
          <div className="flex flex-col gap-6 items-center">
            {appointments.map((a) => (
              <div
                key={a.id}
                className="w-full max-w bg-white border border-gray-200 rounded-lg p-5 shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {a.name}
                    </h3>
                    <p className="text-sm text-gray-500">{a.speciality}</p>
                  </div>
                  <p className="text-md font-medium text-gray-700">
                    Appointment Fee:{" "}
                    <span className="font-bold">{a.fee || "950"} Taka + Vat</span>
                  </p>
                </div>
                <button
                  onClick={() => cancelAppointment(a.id)}
                  className="w-full text-red-500 border border-red-500 px-4 py-2 rounded-full hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  Cancel Appointment
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
