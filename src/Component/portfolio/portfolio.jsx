import React from "react";
import "./portfolio.css";
import PortfolioCard from "../portfolioCard/portfolioCard";

function Portfolio() {
  return (
    /* id="portfolio" matches your Navbar href="#portfolio" */
    <div className="portfolio" id="portfolio">
      <div className="portfoliotitle">
        <h1>MY Latest Work</h1>
      </div>

      {/* Grouping all cards together for better grid control */}
      <div className="portfolio-grid">
        <PortfolioCard />
        <PortfolioCard />
        <PortfolioCard />
        <PortfolioCard />
        <PortfolioCard />
        <PortfolioCard />
      </div>

      <div className="portfolio-btn">
        <button>Show More</button>
      </div>
    </div>
  );
}

export default Portfolio;
