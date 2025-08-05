import React from 'react'
import { NavLink } from 'react-router-dom'
import links from '../utils/Links'
import { usedashboard } from "../pages/DashboardLayout"; 
const NavLinks = ({ isBigsidebar }) => {
  const { user, toggleSidebar } = usedashboard();
  return (
    <div>
      <div className="nav-links">
        {links.map((li) => {
          const { text, path, icon } = li;
          if(path ==='admin' && user.role!=='admin') return;
          return (
            <NavLink
              to={path}
              key={text}
              className="nav-link"
              onClick={isBigsidebar? null :toggleSidebar}
            >
              <span className="icon">{icon} </span>
              {text}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default NavLinks

