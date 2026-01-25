import React from "react";
import "./ServiceCard.css";
import { Link } from "react-router-dom";

function ServiceCard({ cardId, cardtitle, carddescription }) {
  return (
    <div className="ServiceCard">
      <div className="card-number">{cardId}</div>
      <h1 className="card-title">{cardtitle}</h1>
      <p className="card-desc">{carddescription}</p>

      {/* If you want to stay on the same page, you can link this to #contact */}
      <Link to={`/services/${cardId}`} className="readmore">
        Read More <span>→</span>
      </Link>
    </div>
  );
}

export default ServiceCard;
