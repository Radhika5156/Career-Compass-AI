import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "../styles/roadmap.css";
import "../styles/theme.css";
import { fetchCareerByTitle } from "../services/careerService";

const Roadmap = () => {
  const [params] = useSearchParams();
  const [career, setCareer] = useState(null);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState({});
  const title = params.get("title") || "";

  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem("roadmapProgress");
    if (saved) {
      setCompleted(JSON.parse(saved));
    }
  }, []);

  // Fetch career data
  useEffect(() => {
    const load = async () => {
      if (!title) return;
      setError("");
      try {
        const data = await fetchCareerByTitle(title);
        setCareer(data);
      } catch (err) {
        setError("Career not found.");
      }
    };

    load();
  }, [title]);

  // Format roadmap steps
  const roadmapSteps = (career?.roadmap || []).map((step, idx) => ({
    step: idx + 1,
    title: step,
    description: "Focus on this step and build strong fundamentals.",
    duration: "Flexible"
  }));

  // Toggle step completion
  const toggleStep = (step) => {
    const updated = {
      ...completed,
      [step]: !completed[step],
    };

    setCompleted(updated);
    localStorage.setItem("roadmapProgress", JSON.stringify(updated));
  };

  return (
    <div className="roadmap-page">

      {/* Header */}
      <div className="roadmap-header">
        <h1>Career Roadmap</h1>
        <p>
          Step-by-step learning path for becoming a{" "}
          <span className="highlight">
            {career?.title || title || "your career"}
          </span>
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="roadmap-motivation">
          <p>{error}</p>
          <Link to="/career-detail" className="primary-btn">
            Back to Explore
          </Link>
        </div>
      )}

      {/* Timeline */}
      <div className="roadmap-timeline">
        {roadmapSteps.map((item) => (
          <div key={item.step} className="roadmap-step">

            <div className="step-number">{item.step}</div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input
                type="checkbox"
                checked={completed[item.step] || false}
                onChange={() => toggleStep(item.step)}
              />

              <h3
                style={{
                  textDecoration: completed[item.step]
                    ? "line-through"
                    : "none"
                }}
              >
                {item.title}
              </h3>
            </div>

            <p>{item.description}</p>

            <div className="step-footer">
              <span className="step-duration">
                ⏱ {item.duration}
              </span>

              <Link
                to={`/resources?title=${career?.title || title}`}
                className="view-btn"
              >
                View Resources →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Default message */}
      {!career && !error && (
        <div className="roadmap-motivation">
          <p>Select a career from Explore to see a personalized roadmap.</p>
          <Link to="/career-detail" className="primary-btn">
            Explore Careers
          </Link>
        </div>
      )}
    </div>
  );
};

export default Roadmap;