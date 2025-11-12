import { NavLink } from "react-router-dom";

export default function Header() {
  const navClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-500";

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow">
      <div className="flex items-center gap-2">
        <img src="/plus.png" alt="Phudu" className="w-6 h-6" />
        <h1 className="font-bold text-lg">Phudu</h1>
      </div>
      <nav className="flex gap-8">
        <NavLink to="/" className={navClass}>Home</NavLink>
        <NavLink to="/my-bookings" className={navClass}>My-Bookings</NavLink>
        <NavLink to="/blogs" className={navClass}>Blogs</NavLink>
        <NavLink to="/contact-us" className={navClass}>Contact Us</NavLink>
      </nav>
      <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold">
        Emergency
      </button>
    </header>
  );
}
