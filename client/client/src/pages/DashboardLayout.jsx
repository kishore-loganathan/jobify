import Wrapper from "../assets/wrappers/Dashboard";
import { Navbar, BigSidebar, SmallSidebar } from "../components";
import { createContext,useContext } from "react";
import {checkDefaultTheme} from "../App"
import { useState } from "react";
import { toast } from "react-toastify";
import { Outlet, redirect, useLoaderData } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import customFetch from "../utils/customFetch";
const Usercontext=createContext();
export const loader = async () => {
  try {
    const { data } = await customFetch("/users/current-user");
    return data;
  } catch (error) {
    return redirect("/");
  }
  // return 'hello';
};
const Dashboard = ({isDarkThemeEnabled }) => {
  const navigate = useNavigate();
  const  {user}  = useLoaderData();
  console.log(user)
  const [ShowSidebar, setShowSidebar] = useState(false);
  const [IsdarkMode, setIsDarkMode] = useState(checkDefaultTheme());
  const toggleSidebar = () => {
    setShowSidebar(!ShowSidebar);
  };
  const toggleDarkMode = () => {
    setIsDarkMode(!IsdarkMode);
    document.body.classList.toggle("dark-theme", IsdarkMode);
    localStorage.setItem("darkTheme", IsdarkMode);
  };
  const logoutUser = async () => {
    navigate("/");
    await customFetch.get("/auth/logout");
    toast.success("Logout successful");
  };
  return (
    <Usercontext.Provider
      value={{
        user,
        ShowSidebar,
        IsdarkMode,
        toggleSidebar,
        toggleDarkMode,
        logoutUser,
      }}
    >
      <Wrapper>
        <main className="dashboard">
          <SmallSidebar />
          <BigSidebar />
          <div>
            <Navbar />
            <div className="dashboard-page">
              <Outlet context={{user}} />
            </div>
          </div>
        </main>
      </Wrapper>
    </Usercontext.Provider>
  );
};

export default Dashboard;
export const usedashboard=()=>useContext(Usercontext);