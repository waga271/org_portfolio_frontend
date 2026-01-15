import React from "react";
import "./Hero.css";
import HeroImage from "../../assets/images/image.png";
function Hero() {
  return (
    <div className="hero">
      <div className="heroimage">
        <img src={HeroImage} alt="" />
      </div>
      <div className="headline">
        <h1>
          <span>I'm wagaye bililign</span>, and also a frontend web Developer
        </h1>
      </div>
      <div className="herodescription">
        <p>I'm a frontend web developer</p>
      </div>
      <div className="herobutton">
        <button className="contact with">Contact with me</button>
        <button className="resume">My Resume</button>
      </div>
    </div>
  );
}

export default Hero;
