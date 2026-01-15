import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";

function Navbar() {
  const [navmenu, setnavmenu] = useState("home");
  console.log(navmenu);
  return (
    <div className="navbar">
      <div className="logo">
        <img src={logo} alt="" />
      </div>
      <nav>
        <ul>
          <li
            onClick={(e) => setnavmenu("home")}
            className={navmenu === "home" ? "underline" : ""}
          >
            <Link to="/">home</Link>
          </li>
          <li
            onClick={(e) => setnavmenu("About")}
            className={navmenu === "About" ? "underline" : ""}
          >
            <Link to="/About">About</Link>
          </li>
          <li
            onClick={(e) => setnavmenu("service")}
            className={navmenu === "service" ? "underline" : ""}
          >
            <Link to="/service">service</Link>
          </li>
          <li
            onClick={(e) => setnavmenu("portfolio")}
            className={navmenu === "portfolio" ? "underline" : ""}
          >
            <Link to="/portfolio">portfolio</Link>
          </li>
          <li
            onClick={(e) => setnavmenu("contact")}
            className={navmenu === "contact" ? "underline" : ""}
          >
            <Link to="/contact">contact</Link>
          </li>
        </ul>
      </nav>
      <div className="navbutton">
        <button>connect with me</button>
      </div>
    </div>
  );
}

export default Navbar;
