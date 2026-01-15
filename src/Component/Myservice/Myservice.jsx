import React from "react";
import "./MyService.css";
import ServiceCard from "../ServiceCard/ServiceCard";

function MyService() {
  return (
    <div className="MyService">
      <div className="servicetitle">
        <h1>My Services</h1>
      </div>
      <div className="MyServicecomponent">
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
          cardtitle="Beautifulcode"
          carddescription="working on projects, I write beautifull and clear codes to make them better readable for any partner or client."
        />
      </div>
      <div className="MyServicecomponent">
        <ServiceCard
          cardId="04"
          cardtitle="on time"
          carddescription="Always responsible to complate any given project on time."
        />
        <ServiceCard
          cardId="05"
          cardtitle="quick learner"
          carddescription="I like to learn new things and I have the ability to learn it quickly."
        />
        <ServiceCard
          cardId="06"
          cardtitle="online"
          carddescription="Easy to reach and happy to help."
        />
      </div>
    </div>
  );
}

export default MyService;
