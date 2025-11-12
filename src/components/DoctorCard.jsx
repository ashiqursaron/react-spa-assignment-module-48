import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 w-80">
      <img src={doctor.image} alt={doctor.name} className="rounded-xl mb-4 mx-auto block" />
      <div className="flex justify-center gap-2 mb-2">
        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">Available</span>
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">{doctor.experience}</span>
      </div>
      <h3 className="font-semibold text-lg text-black">{doctor.name}</h3>
      <p className="text-gray-500 text-sm mb-3">{doctor.speciality}</p>
      <hr className="border-dashed my-2" />
      <p className="text-sm text-gray-600 mb-3">Reg No: {doctor.reg}</p>
      <Link
        to={`/doctor/${doctor.id}`}
        className="border border-blue-600 text-blue-600 rounded-full px-4 py-2 inline-block font-medium 
    hover:bg-blue-600 hover:text-white hover:border-blue-600 
    transition duration-300"
      >
        View Details
      </Link>
    </div>
  );
}
