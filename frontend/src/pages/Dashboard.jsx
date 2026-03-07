import React, { useEffect, useMemo, useState, useContext } from "react";
import { Bar } from "react-chartjs-2";
import "../styles/dashboard.css";
import "../styles/theme.css";
import { Link, useNavigate } from "react-router-dom";


import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import CareerCard from "../component/CareerCard";
import { AuthContext } from "../context/AuthContext";
import { getMe } from "../services/userService";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const me = await getMe(user.token);
        updateUser(me);
      } catch (err) {
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [user, updateUser, navigate]);

  const scores = user?.interestScores || null;
  const careers = user?.recommendedCareers || [];
  const explanation = user?.recommendationExplanation || "";
  const topCareerTitle = careers.length > 0 ? careers[0].title : "";

  const topStrengths = useMemo(() => {
    if (!scores) return [];
    return Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
  }, [scores]);

  const chartData = useMemo(() => {
    if (!scores) return null;
    return {
      labels: Object.keys(scores),
      datasets: [
        {
          label: "Skill Score",
          data: Object.values(scores),
          backgroundColor: "#2563eb",
          borderRadius: 8,
        },
      ],
    };
  }, [scores]);

  if (loading) return <div className="dashboard-page">Loading...</div>;

 return (

      <div className="dashboard-page">
      <div className="dashboard-hero">
        <div>
          <h1>Your Career Dashboard</h1>
          <p>Track your strengths and explore the best careers.</p>
        </div>

        <div className="dashboard-actions">
          <Link to="/career-test" className="primary-btn">
            Retake Test
          </Link>
        </div>
      </div>

      {error && <p className="auth-error">{error}</p>}

      {!scores && (
        <div className="dashboard-empty">
          <h2>No test results yet</h2>
          <Link to="/career-test" className="primary-btn">
            Start Career Test
          </Link>
        </div>
      )}

      {scores && (
        <>
          <div className="dashboard-grid">

            {/* Chart */}
            <div className="dashboard-card">
              <h2>Skill Analysis</h2>
              {chartData && (
                <Bar
                  data={chartData}
                  options={{ animation: { duration: 1500 } }}
                />
              )}
            </div>

            {/* Strengths */}
            <div className="strength-list">

              {topStrengths.map(([name, value], i) => (
                <div key={i} className="strength-card">

                  <div className="strength-label">
                    <span>{name}</span>
                    <span className="score">{value} / 10</span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${value * 10}%` }}
                    />
                  </div>

                </div>
              ))}

              <div className="explanation-box">
                <h4>Why these careers?</h4>
                <p>{explanation}</p>
              </div>

            </div>

          </div> {/* ✅ THIS WAS MISSING */}

          {/* Careers */}
          <h2 className="dashboard-title">Recommended Careers</h2>

          <div className="career-grid">
            {careers.map((career, index) => (
              <CareerCard key={index} career={career} />
            ))}
          </div>

          <div className="dashboard-cta">
            <Link
              to={
                topCareerTitle
                  ? `/roadmap?title=${encodeURIComponent(topCareerTitle)}`
                  : "/career-detail"
              }
              className="primary-btn"
            >
              View Career Roadmap →
            </Link>
          </div>
        </>
      )}

    </div>
)};

export default Dashboard;
