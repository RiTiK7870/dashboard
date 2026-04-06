import React from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  return (
    <div className="sidebar">

      <span
        className="close-btn"
        onClick={() => document.body.classList.remove("sidebar-open")}
      >
        ✖
      </span>

      <h2>Finance Logo</h2>

      <ul>

        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">
            <i className="fa fa-home"></i> Dashboard
          </Link>
        </li>

        <li className={location.pathname === "/transactions" ? "active" : ""}>
          <Link to="/transactions">
            <i className="fa fa-exchange-alt"></i> Transactions
          </Link>
        </li>

        <li className={location.pathname === "/analytics" ? "active" : ""}>
          <Link to="/analytics">
            <i className="fa fa-chart-pie"></i> Analytics
          </Link>
        </li>

        <li>
          <a href="#">
            <i className="fa fa-cog"></i> Settings
          </a>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;