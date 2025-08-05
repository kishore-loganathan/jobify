import React from 'react'
import Wrapper from '../assets/wrappers/BigSidebar'
import NavLinks from './NavLinks'
import { usedashboard } from '../pages/DashboardLayout'
import Logo from './Logo'
const Bigsidebar = () => {
const {ShowSidebar,toggleSidebar} =usedashboard();
  return (
    <Wrapper>
      <div
        className={
          ShowSidebar ? "sidebar-container " : "sidebar-container show-sidebar"
        }
      >
        <div className="content ">
          <header>
            <Logo></Logo>
          </header>
          <NavLinks isBigsidebar></NavLinks>
        </div>
      </div>
    </Wrapper>
  );
}

export default Bigsidebar
