import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Dashboard from "./pages/dashboard";
import DonateFood from "./pages/Donatefood";
import Blood from "./pages/blood";
import Food from "./pages/food";
import Login from "./pages/login";
import Register from "./pages/Register";
import ConfirmFood from "./pages/Confrimfood";
import BloodGuidelines from "./pages/BloodGuidelines";
import RegisterDonor from "./pages/RegisterDonor";
import DonorDirectory from "./pages/Donordirectory";
import DonorHistory from "./pages/DonorHistory";
import RequestBlood from "./pages/Requestblood";
import Home from "./pages/Home";
import App from "./App";

import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/food",
    element: <Food />,
  },
  {
    path: "/blood",
    element: <Blood />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/donatefood",
    element: <DonateFood />,
  },
  {
    path: "/confirmfood",
    element: <ConfirmFood />,
  },
  {
  path: "/guidelines",
  element: <BloodGuidelines />,
},
{
  path: "/registerdonor",
  element: <RegisterDonor />,
},
{
 path: "/donordirectory",
 element: <DonorDirectory/>
},
{
 path: "/donorhistory",
 element: <DonorHistory/>
},
{
 path: "/requestblood",
 element: <RequestBlood/>
}
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);