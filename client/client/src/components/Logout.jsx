import React from 'react'
import { FaUserCircle, FaCaretDown } from "react-icons/fa";
import Wrapper from "../assets/wrappers/LogoutContainer";
import { useState } from "react";
import { usedashboard} from "../pages/DashboardLayout";
const Logout = () => {
    const [showLogout, setShowLogout] = useState(false);
    const {logoutUser,user} =usedashboard();
  return (

    <Wrapper>
       <button type='button' onClick={()=>setShowLogout(!showLogout)} className='btn logout-btn'>
  {user.avatar ? <img src={user.avatar} alt='avatar' className='img' /> : (<FaUserCircle />)}
        {user.name}
        <FaCaretDown></FaCaretDown>
       </button>
       <div className={showLogout ?'dropdown show-dropdown':'dropdown' }>
        <button type='button' className='dropdown-btn' onClick={logoutUser}>logout</button>
       </div>
    </Wrapper>
  )
}

export default Logout;
