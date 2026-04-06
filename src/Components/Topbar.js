import React, { useState } from "react";
import profile from "../assets/img/profile.jpg";

function Topbar({ title }) {

  const [role, setRole] = useState("viewer");

  const changeRole = (value) => {
    setRole(value);
    console.log("Role changed to:", value);
  };

  const toggleSidebar = () => {
    document.body.classList.toggle("sidebar-open");
  };

  return (
    <div className="topbar">

      <span className="menu-btn" onClick={toggleSidebar}>
        <i className="fa fa-bars"></i>
      </span>

      {/* Page Title */}
      <h2>{title}</h2>

      {/* Right Side */}
      <div className="profile">

        {/* Role Dropdown */}
        <select value={role} onChange={(e) => changeRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Profile */}
        <div className="profile-info">
          <div><img src={profile} alt="Profile" /></div>
          <div><span>{role}</span></div>
        </div>

      </div>

    </div>
  );
}

export default Topbar;