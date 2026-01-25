import React from "react";
import "./Hero.css";
import HeroImage from "../../assets/images/image.png";

function Hero() {
  return (
    /* id="home" connects to your Navbar href="#home" */
    <div className="hero" id="home">
      <div className="hero-image-container">
        <img src={HeroImage} alt="Wagaye Bililign" />
      </div>

      <div className="hero-content">
        <h1 className="headline">
          <span>I'm Wagaye Bililign</span>, <br />a Frontend Web Developer
        </h1>

        <div className="herodescription">
          <p>
            I build modern, responsive, and user-friendly websites. Currently a
            Software Engineering student passionate about clean code.
          </p>
        </div>

        <div className="herobutton">
          {/* Scrolls down to contact section */}
          <a href="#contact" className="contact-btn">
            Contact with me
          </a>
          <button className="resume-btn">My Resume</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
