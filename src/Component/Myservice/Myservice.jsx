import React from "react";
import "./MyService.css";
import ServiceCard from "../ServiceCard/ServiceCard";

function MyService() {
  return (
    /* Added id="service" here */
    <div className="MyService" id="service">
      <div className="servicetitle">
        <h1>My Services</h1>
      </div>

      {/* Put all cards in one main container for easy grid styling */}
      <div className="MyServiceContainer">
        <ServiceCard
          cardId="01"
          cardtitle="Web Development"
          carddescription="I do some research before starting my development to choose the right way for the job."
        />
        <ServiceCard
          cardId="02"
          cardtitle="Responsive Design"
          carddescription="I design my website for every screen size and make sure it looks great on every device."
        />
        <ServiceCard
          cardId="03"
          cardtitle="Beautiful Code"
          carddescription="Working on projects, I write beautiful and clear codes to make them readable for any partner."
        />
        <ServiceCard
          cardId="04"
          cardtitle="On Time"
          carddescription="Always responsible to complete any given project on time."
        />
        <ServiceCard
          cardId="05"
          cardtitle="Quick Learner"
          carddescription="I like to learn new things and I have the ability to learn it quickly."
        />
        <ServiceCard
          cardId="06"
          cardtitle="Online"
          carddescription="Easy to reach and happy to help."
        />
      </div>
    </div>
  );
}

export default MyService;
