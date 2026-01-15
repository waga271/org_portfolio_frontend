import React from "react";
import "./ServiceCard.css";
import { Link } from "react-router-dom";

function ServiceCard({ cardId, cardtitle, carddescription }) {
  return (
    <div className="ServiceCard">
      <h2>{cardId}</h2>
      <h1>{cardtitle}</h1>
      <p>{carddescription}</p>
      <Link to={`/services/${cardId}`} className="readmore">
        Read more
      </Link>
    </div>
  );
}

export default ServiceCard;
