import doctors from "../data/doctors.json";
import DoctorCard from "../components/DoctorCard";
import StatsCard from "../components/StatsCard";
import { useState } from "react";

export default function Home() {
  const [showAll, setShowAll] = useState(false);
  const displayDoctors = showAll ? doctors : doctors.slice(0, 6);

  return (
    <div className="text-center space-y-16 px-4 py-10">
      {/* Banner Section */}
      <section className="border-2 border-white rounded-lg">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Dependable Care, Backed by Trusted Professionals.
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto mb-6">
          Our platform connects you with verified, experienced doctors...
        </p>
        <div className="flex justify-center items-center gap-3 mb-8">
          <input
            placeholder="Search any doctor..."
            className="px-5 py-3 rounded-full border w-80"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full">
            Search Now
          </button>
        </div>
        <div className="flex justify-center gap-4">
          <img src="/banner-img-1.png" className="rounded-xl w-1/3" />
          <img src="/banner-img-1.png" className="rounded-xl w-1/3" />
        </div>
      </section>

      {/* Best Doctors Section */}
      <section>
        <h2 className="text-2xl font-bold text-black mb-3">Our Best Doctors</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-8">
          Our platform connects you with verified, experienced doctors...
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {displayDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-full mt-6"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "View All Doctors"}
        </button>
      </section>

      {/* Statistics Section */}
      <section>
        <h2 className="text-2xl font-bold text-black mb-3">
          We Provide Best Medical Services
        </h2>
        <p className="text-gray-500 mb-8">
          Our platform connects you with verified, experienced doctors...
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          <StatsCard label="Total Doctors" end={199} />
          <StatsCard label="Total Reviews" end={467} />
          <StatsCard label="Patients" end={1900} />
          <StatsCard label="Total Staffs" end={300} />
        </div>
      </section>
    </div>
  );
}
