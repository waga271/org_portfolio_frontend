import React from "react";
import "./Contact.css";
function Contact() {
  return (
    <div className="contact">
      <div className="contacttitle">
        <h1>Get in touch</h1>
      </div>
      <div className="contactbody">
        <div className="contactleft">
          <h1>let's talk</h1>
          <p>
            if you have any client which you frontend web developer you can get
            the following social media
          </p>
          <ul>
            <li>
              <span>Email:-</span> wagaye793@gmail.com
            </li>
            <li>
              <span>PHONE:-</span>0906977055
            </li>
            <li>
              <span>location:-</span>injibara,Ethiopia
            </li>
          </ul>
        </div>
        <div className="contactright">
          <label htmlFor="">your Name</label>
          <input type="text" placeholder="Enter your Name" />
          <label htmlFor="">your Email</label>
          <input type="text" placeholder="your Email" />
          <label htmlFor="">write yor message</label>
          <textarea type="text" placeholder="Enter your message" />
        </div>
      </div>
      <div className="contactButton">
        <button>submit</button>
      </div>
    </div>
  );
}
export default Contact;
