// import CountUp from "react-countup";

// export default function StatsCard({ label, end }) {
//   return (
//     <div className="bg-white shadow rounded-xl p-6 w-48 text-center">
//       <h3 className="text-3xl font-bold">
//         <CountUp end={end} duration={2.5} />+
//       </h3>
//       <p className="text-gray-500 mt-2">{label}</p>
//     </div>
//   );
// }
import CountUp from "react-countup";

export default function StatsCard({ label, end }) {
  return (
    // Subtle gradient, stronger shadow, rounded corners, fixed size
    <div className="bg-gradient-to-br from-white to-blue-50 shadow-lg hover:shadow-xl transition duration-500 rounded-2xl p-6 w-56 h-36 flex flex-col justify-center items-center transform hover:scale-105">
      
      {/* Larger font, bold, blue color */}
      <h3 className="text-4xl font-extrabold text-blue-700">
        <CountUp 
          end={end} 
          duration={3} // Increased duration for better visibility
          enableScrollSpy={true} // Add scroll spy for activation
          scrollSpyOnce={true} // Only animate once
        />+
      </h3>
      
      {/* Slightly larger, darker gray text, margin top */}
      <p className="text-gray-600 mt-3 text-base font-medium">{label}</p>
      
    </div>
  );
}