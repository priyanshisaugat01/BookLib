import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/auth");
  };

  return (
    <div className="home-page">
      <div className="home-overlay"></div>

      <div className="home-content">
        <p className="home-tag">Your Personal Reading World</p>

        <h1>
          Where Every Book
          <span> Finds Its Reader</span>
        </h1>

        <p className="home-description">
          Books are more than stories — they are comfort, adventure, wisdom,
          and escape. Our website helps readers discover beautiful books,
          explore genres they love, and build their own little bookshelf of
          unforgettable reads.
        </p>

        <div className="home-buttons">
          <button className="get-started-btn" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;