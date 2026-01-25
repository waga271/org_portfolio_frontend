import React from "react";
import "./portfolioCard.css";
import { Link } from "react-router-dom";
import defaultImage from "../../assets/images/puppy-1.jpg";

function PortfolioCard({ portfolioImage, portfolioheadline, category }) {
  return (
    <div className="portfoliocard">
      {/* If you are staying on one page, you can change Link to a <div> */}
      <Link to={`/portfolio/${portfolioheadline}`} className="portfolio-link">
        <div className="portfolio-image-container">
          <img src={portfolioImage || defaultImage} alt={portfolioheadline} />

          {/* Hover Overlay */}
          <div className="portfolio-overlay">
            <div className="overlay-content">
              <h1>{portfolioheadline || "Project Title"}</h1>
              <p>{category || "Web Design"}</p>
              <span className="read-more">View Project →</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default PortfolioCard;
