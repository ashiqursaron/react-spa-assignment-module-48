import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="top-right"
        containerClassName="fixed top-8 right-8 z-[9999]"
        toastOptions={{
          duration: 4000,
          style: {
            background: "white",
            color: "#111",
            borderLeft: "4px solid #3b82f6",
            padding: "16px",
            borderRadius: "8px",
          },
        }}
      />
    </div>
  );
}
