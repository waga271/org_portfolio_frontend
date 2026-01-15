import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <hr />
      <div className="footerInfo">
        <p>© 2025 Wagaye Bililign. All rights reserved.</p>
        <ul>
          <li>
            <a href="/terms">Terms of Service</a>
          </li>
          <li>
            <a href="/privacy">Privacy Policy</a>
          </li>
          <li>
            <a href="#contact">Connect with me</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
