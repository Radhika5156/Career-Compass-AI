import React, { useContext, useMemo, useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Container, Badge, ListGroup } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import { fetchAllCareers, fetchCareerByTitle } from "../services/careerService";
import careers from "../utils/careers";
import CareerCard from "../component/CareerCard";
import "../styles/theme.css";
import "../styles/dashboard.css";

const CareerDetail = () => {
  const [params] = useSearchParams();
  const { user } = useContext(AuthContext);
  const title = params.get("title") || "";
  const [careerList, setCareerList] = useState([]);
  const [careerDetail, setCareerDetail] = useState(null);
  const [error, setError] = useState("");

  const careerFromUser = useMemo(() => {
    if (!user?.recommendedCareers) return null;
    return user.recommendedCareers.find(
      (item) => item.title?.toLowerCase() === title.toLowerCase()
    );
  }, [user, title]);

  const careerFromList = useMemo(() => {
    return careers.find(
      (item) => item.name?.toLowerCase() === title.toLowerCase()
    );
  }, [title]);

  useEffect(() => {
    const load = async () => {
      setError("");
      if (!title) {
        try {
          const data = await fetchAllCareers();
          setCareerList(data);
        } catch (err) {
          setCareerList(careers.map((c) => ({
            title: c.name,
            category: c.category,
            description: c.description || "Career details and growth opportunities.",
            skills: c.skills,
            salaryRange: c.salary,
            roadmap: c.roadmap
          })));
        }
        return;
      }

      if (careerFromUser) {
        setCareerDetail(careerFromUser);
        return;
      }

      try {
        const data = await fetchCareerByTitle(title);
        setCareerDetail(data);
      } catch (err) {
        setCareerDetail(careerFromList || null);
        if (!careerFromList) {
          setError("Career not found.");
        }
      }
    };

    load();
  }, [title, careerFromUser, careerFromList]);

  if (!title) {
    return (
      <Container className="mt-5 mb-5">
        <h2 className="text-center mb-4">Explore Career Options</h2>
        {error && <p className="auth-error">{error}</p>}
        <div className="career-grid">
          {careerList.map((career, index) => (
            <CareerCard key={`${career.title}-${index}`} career={career} />
          ))}
        </div>
      </Container>
    );
  }

  if (!careerDetail) {
    return (
      <Container className="mt-5 mb-5">
        <h2>Career not found</h2>
        <p>Please go back and select a career from your dashboard.</p>
        <Link to="/Dashboard" className="primary-btn">Back to Dashboard</Link>
      </Container>
    );
  }

  return (
    <Container className="mt-5 mb-5">
      <div className="feature-card">
        <h2 className="fw-bold">{careerDetail.title || careerDetail.name}</h2>
        <Badge bg="primary" className="mb-3">{careerDetail.category}</Badge>
        <p>{careerDetail.description || "Career details and growth opportunities."}</p>

        <h6 className="mt-3">Skills Required</h6>
        <ListGroup className="mb-3">
          {(careerDetail.skills || []).map((skill, idx) => (
            <ListGroup.Item key={idx}>{skill}</ListGroup.Item>
          ))}
        </ListGroup>

        <h6>Career Roadmap</h6>
        <ListGroup numbered className="mb-3">
          {(careerDetail.roadmap || []).map((step, idx) => (
            <ListGroup.Item key={idx}>{step}</ListGroup.Item>
          ))}
        </ListGroup>

        <p><strong>Salary Range:</strong> {careerDetail.salaryRange || careerDetail.salary}</p>
        {careerDetail.futureScope && (
          <p><strong>Future Scope:</strong> {careerDetail.futureScope}</p>
        )}
        <Link to={`/roadmap?title=${encodeURIComponent(careerDetail.title || careerDetail.name)}`} className="primary-btn">
          View Roadmap →
        </Link>
      </div>
    </Container>
  );
};

export default CareerDetail;
