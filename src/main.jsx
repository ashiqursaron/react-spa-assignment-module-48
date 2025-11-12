import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import DoctorDetails from "./pages/DoctorDetails.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import Blogs from "./pages/Blogs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./index.css";
import { AppointmentProvider } from "./context/AppointmentContext.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "doctor/:id", element: <DoctorDetails /> },
      { path: "my-bookings", element: <MyBookings /> },
      { path: "blogs", element: <Blogs /> },
      { path: "contact-us", element: <ContactUs /> },
      { path: "*", element: <Home /> }, // fallback to home
    ],
  },
]);

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <RouterProvider router={router} />
// );
ReactDOM.createRoot(document.getElementById("root")).render(
  <AppointmentProvider>
    <RouterProvider router={router} />
  </AppointmentProvider>
);
