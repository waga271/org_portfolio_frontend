import React from "react";
import "./portfolio.css";
import PortfolioCard from "../portfolioCard/portfolioCard";

function Portfolio() {
  return (
    <div className="portfolio">
      <div className="portfoliotitle">
        <h1>MY Latest Work</h1>
      </div>
      <div className="portfoliocomponent">
        <PortfolioCard />
        <PortfolioCard />
        <PortfolioCard />
      </div>
      <div className="portfoliocomponent">
        <PortfolioCard />
        <PortfolioCard />
        <PortfolioCard />
      </div>
    </div>
  );
}

export default Portfolio;
