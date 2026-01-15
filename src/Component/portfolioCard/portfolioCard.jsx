import React from "react";
import "./portfolioCard.css";
import { Link } from "react-router-dom";
import defaultImage from "../../assets/images/puppy-1.jpg"; // renamed to avoid conflict

function PortfolioCard({ portfolioImage, portfolioheadline }) {
  return (
    <div className="portfoliocard">
      <Link to={`/portfolio/${portfolioheadline}`}>
        <div className="imagewithheadline">
          <img src={portfolioImage || defaultImage} alt={portfolioheadline} />
          <h1>{portfolioheadline || "Meklit Portfolio Website"}</h1>
        </div>
      </Link>
    </div>
  );
}

export default PortfolioCard;
