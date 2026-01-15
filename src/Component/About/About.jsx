import React from "react";
import "./About.css";
import AboutImage from "../../assets/images/image.jpg";

function About() {
  return (
    <div className="about">
      <div className="aboutTitle">
        <h1>About me</h1>
      </div>
      <div className="aboutbody">
        <div className="aboutImage">
          <img src={AboutImage} alt="" />
        </div>
        <div className="aboutDescAndSkill">
          <div className="aboutDescription">
            <p>I'm frontend web developer</p>
            <p>And I'm software engineering student</p>
          </div>
          <div className="aboutSkill">
            <ul>
              <li>
                HTML{" "}
                <span>
                  <hr />
                </span>
              </li>
              <li>
                CSS{" "}
                <span>
                  <hr />
                </span>
              </li>
              <li>
                JAVASCRIPT{" "}
                <span>
                  <hr />
                </span>
              </li>
              <li>
                REACT{" "}
                <span>
                  <hr />
                </span>
              </li>
              <li>
                Mysqldatabase{" "}
                <span>
                  <hr />
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
