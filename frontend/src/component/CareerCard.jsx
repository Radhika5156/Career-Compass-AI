import React from "react";
import { Link } from "react-router-dom";

const CareerCard = ({ career }) => {
  return (
    <div className="career-card">
      <div className="career-card-header">
        <h3>{career.title}</h3>
        <span className="career-badge">{career.category}</span>
      </div>

      <p className="career-card-desc">
        {career.description ||
          "Explore required skills, salary trends, and future scope."}
      </p>

      <div className="career-card-meta">
        <span>Salary: {career.salaryRange || "N/A"}</span>
      </div>

      <Link
        to={`/career-detail?title=${encodeURIComponent(career.title)}`}
        className="career-link"
      >
        View Details →
      </Link>
    </div>
  );
};

export default CareerCard;
