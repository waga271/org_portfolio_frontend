import React from "react";
import "./Contact.css";

function Contact() {
  return (
    /* Added id="contact" for your smooth scroll system */
    <div className="contact" id="contact">
      <div className="contacttitle">
        <h1>Get in touch</h1>
      </div>
      <div className="contactbody">
        <div className="contactleft">
          <h1>Let's talk</h1>
          <p>
            I'm currently available to take on new projects. If you're looking
            for a frontend developer, feel free to reach out through any of
            these channels:
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <span>Email:</span> wagaye793@gmail.com
            </div>
            <div className="contact-item">
              <span>Phone:</span> +251 906977055
            </div>
            <div className="contact-item">
              <span>Location:</span> Injibara, Ethiopia
            </div>
          </div>
        </div>

        <form className="contactright">
          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" />

          <label>Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" />

          <label>Write your message here</label>
          <textarea placeholder="Enter your message" rows="6" name="message" />

          <button type="submit" className="submit-btn">
            Submit now
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
