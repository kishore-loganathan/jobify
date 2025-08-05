import React from 'react'
import Wrapper from '../assets/wrappers/Navbar'
import{ FaAlignLeft} from 'react-icons/fa'
import Logo from './Logo'
import { usedashboard } from '../pages/DashboardLayout'
import Logout from "./Logout";
import ThemeToggle from "./Toggle";
const Navbar = () => {
  const {toggleSidebar}=usedashboard();
  return (
    <Wrapper>
      <div className="nav-center">
        <button className="toggle-btn" onClick={toggleSidebar}>
          <FaAlignLeft></FaAlignLeft>
        </button>
        <div>
          <Logo></Logo>
          <h4 className="logo-text">dashboard</h4>
        </div>
        <div className="btn-container">
          <ThemeToggle></ThemeToggle>
          <Logout></Logout>
        </div>
      </div>
    </Wrapper>
  );
}

export default Navbar
