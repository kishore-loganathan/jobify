import React, { useContext } from "react";
import Wrapper from "../assets/wrappers/SmallSidebar";
import { usedashboard } from "../pages/DashboardLayout"; 
import { FaTimes } from "react-icons/fa";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
const Smallsidebar = () => {
  const data = usedashboard();
  console.log(data);
  const{ShowSidebar,toggleSidebar} =usedashboard();
  return (
    <Wrapper>
      <div className={ShowSidebar ? "sidebar-container show-sidebar": "sidebar-container"}>
        <div className="content">
          <button type="button" className="close-btn" onClick={toggleSidebar}>
            <FaTimes></FaTimes>
          </button>
        <header>
          <Logo></Logo>
        </header>
        <NavLinks></NavLinks>
        </div>
      </div>
    </Wrapper>
  );
};

export default Smallsidebar;
