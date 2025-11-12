export default function Footer() {
  return (
    <footer className="bg-white py-10 text-center border-t">
      <div className="flex justify-center items-center gap-2 mb-4">
        <img src="/plus.png" alt="Phudu" className="w-6 h-6" />
        <span className="font-bold text-lg">Phudu</span>
      </div>

      <div className="flex justify-center gap-8 mb-4">
        <a href="/">Home</a>
        <a href="/my-bookings">My-Bookings</a>
        <a href="/blogs">Blogs</a>
        <a href="/contact-us">Contact Us</a>
      </div>

      <hr className="w-3/4 mx-auto mb-4" />

      <div className="flex justify-center gap-6">
        <img src="/fb.png" className="w-8 h-8 rounded-full" />
        <img src="/x.png" className="w-8 h-8 rounded-full" />
        <img src="/in.png" className="w-8 h-8 rounded-full" />
        <img src="/yt.png" className="w-8 h-8 rounded-full" />
      </div>
    </footer>
  );
}
