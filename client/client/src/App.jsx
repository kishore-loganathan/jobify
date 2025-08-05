import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  HomeLayout,
  Landing,
  Register,
  Login,
  DashboardLayout,
  Error,
  AddJob,
  Stats,
  AllJobs,
  EditJob,
  Profile,
  Admin,
} from "./pages";
import { action as registeraction } from "./pages/Register";
import { action as loginaction } from "./pages/Login";
import { action as addjobaction } from "./pages/AddJob";
import { loader as dashboardLoader } from "./pages/DashboardLayout";
import { loader as alljobLoader } from "./pages/AllJobs";
import { action as editaction } from "./pages/EditJob";
import { loader as editLoader } from "./pages/EditJob";
import { action as deleteJobAction } from "./pages/DeleteJob";
import { action as profileAction } from "./pages/Profile";
import { loader as adminLoader } from "./pages/Admin";
import { loader as StatsLoader } from "./pages/Stats";
export const checkDefaultTheme = () => {
  const isDarkTheme = localStorage.getItem("darkTheme") === "true";
  document.body.classList.toggle("dark-theme", isDarkTheme);
  return isDarkTheme;
};
checkDefaultTheme();

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />,
      },      {
        path: "landing",
        element: <Landing />,
      },
      {
        path: "register",
        element: <Register />,
        action: registeraction,
      },
      {
        path: "login",
        element: <Login />,
        action: loginaction,
      },
      {
        path: "dashboard",
        element: <DashboardLayout />,
        loader: dashboardLoader,
        children: [
          {
            index: true,
            element: <AddJob />,
             action: addjobaction,
          },
          { path: "stats", element: <Stats />,
            loader: StatsLoader,
           },
          {
            path: "all-jobs",
            element: <AllJobs />,
            loader: alljobLoader,
          },
          {
            path: "profile",
            element: <Profile />,
            action: profileAction,
          },
          {
            path: "admin",
            element: <Admin />,
            loader: adminLoader,
          },
          {
            path :"edit-job/:id",
            element: <EditJob />, 
            loader: editLoader,
            action: editaction,
          },
          { path: 'delete-job/:id', action: deleteJobAction },
        ],
      },
      {
        path: "error",
        element: <Error />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
