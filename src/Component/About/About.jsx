import React from "react";
import "./About.css";
import AboutImage from "../../assets/images/image.jpg";

function About() {
  return (
    /* Added id="about" here */
    <div className="about" id="about">
      <div className="aboutTitle">
        <h1>About me</h1>
      </div>
      <div className="aboutbody">
        <div className="aboutImage">
          <img src={AboutImage} alt="Profile" />
        </div>
        <div className="aboutDescAndSkill">
          <div className="aboutDescription">
            <p>I'm a frontend web developer</p>
            <p>And I'm a software engineering student</p>
          </div>
          <div className="aboutSkill">
            <ul>
              <li>
                HTML{" "}
                <span>
                  <hr style={{ width: "90%" }} />
                </span>
              </li>
              <li>
                CSS{" "}
                <span>
                  <hr style={{ width: "85%" }} />
                </span>
              </li>
              <li>
                JAVASCRIPT{" "}
                <span>
                  <hr style={{ width: "75%" }} />
                </span>
              </li>
              <li>
                REACT{" "}
                <span>
                  <hr style={{ width: "80%" }} />
                </span>
              </li>
              <li>
                MySQL{" "}
                <span>
                  <hr style={{ width: "70%" }} />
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
