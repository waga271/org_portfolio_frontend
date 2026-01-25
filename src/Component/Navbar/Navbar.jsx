// import React, { useState } from "react";
// import "./Navbar.css";
// import logo from "../../assets/images/logo.png";
// import { Link } from "react-router-dom";

// function Navbar() {
//   const [navmenu, setnavmenu] = useState("home");
//   console.log(navmenu);
//   return (
//     <div className="navbar">
//       <div className="logo">
//         <img src={logo} alt="" />
//       </div>
//       <nav>
//         <ul>
//           <li
//             onClick={(e) => setnavmenu("home")}
//             className={navmenu === "home" ? "underline" : ""}
//           >
//             <Link to="/">home</Link>
//           </li>
//           <li
//             onClick={(e) => setnavmenu("About")}
//             className={navmenu === "About" ? "underline" : ""}
//           >
//             <Link to="/About">About</Link>
//           </li>
//           <li
//             onClick={(e) => setnavmenu("service")}
//             className={navmenu === "service" ? "underline" : ""}
//           >
//             <Link to="/service">service</Link>
//           </li>
//           <li
//             onClick={(e) => setnavmenu("portfolio")}
//             className={navmenu === "portfolio" ? "underline" : ""}
//           >
//             <Link to="/portfolio">portfolio</Link>
//           </li>
//           <li
//             onClick={(e) => setnavmenu("contact")}
//             className={navmenu === "contact" ? "underline" : ""}
//           >
//             <Link to="/contact">contact</Link>
//           </li>
//         </ul>
//       </nav>
//       <div className="navbutton">
//         <button>connect with me</button>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/images/logo.png";
//import { Link } from "react-router-dom";

function Navbar() {
  const [navmenu, setnavmenu] = useState("home");

  return (
    <div className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>
      <nav>
        <ul>
          <li className={navmenu === "home" ? "underline" : ""}>
            <a href="#home" onClick={() => setnavmenu("home")}>
              home
            </a>
          </li>
          <li className={navmenu === "about" ? "underline" : ""}>
            <a href="#about" onClick={() => setnavmenu("about")}>
              About
            </a>
          </li>
          <li className={navmenu === "service" ? "underline" : ""}>
            <a href="#service" onClick={() => setnavmenu("service")}>
              service
            </a>
          </li>
          <li className={navmenu === "portfolio" ? "underline" : ""}>
            <a href="#portfolio" onClick={() => setnavmenu("portfolio")}>
              portfolio
            </a>
          </li>
          <li className={navmenu === "contact" ? "underline" : ""}>
            <a href="#contact" onClick={() => setnavmenu("contact")}>
              contact
            </a>
          </li>
        </ul>
      </nav>
      <div className="navbutton">
        <a href="#contact" className="connect-btn">
          connect with me
        </a>
      </div>
    </div>
  );
}

export default Navbar;
