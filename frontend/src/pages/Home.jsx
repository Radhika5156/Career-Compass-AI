import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../styles/theme.css";

const Home = () => {
  const navigate = useNavigate();

  const handleStartTest = () => {
    const user = localStorage.getItem("user"); // change if you store token differently

    if (user) {
      navigate("/career-test");
    } else {
      navigate("/login");
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <span className="hero-badge mb-3">
                AI-Powered Career Guidance
              </span>

              <h1 className="mt-3">
                Discover Your Ideal <br />
                Career Path
              </h1>

              <p className="mt-3 text-muted">
                Stop thinking only about traditional careers. Our AI analyzes
                your interests, skills, and academics to recommend diverse
                career opportunities.
              </p>

              <div className="mt-4">
                <Button
                  className="primary-btn me-3"
                  onClick={handleStartTest}
                >
                  Start Career Test →
                </Button>

                <Button
                  className="secondary-btn"
                  onClick={() => navigate("/explore")}
                >
                  Learn More
                </Button>
              </div>

              <Row className="mt-5 text-center">
                <Col>
                  <h5 className="text-primary">500+</h5>
                  <small>Career Paths</small>
                </Col>
                <Col>
                  <h5 className="text-primary">10k+</h5>
                  <small>Students Guided</small>
                </Col>
                <Col>
                  <h5 className="text-primary">98%</h5>
                  <small>Match Accuracy</small>
                </Col>
              </Row>
            </Col>

            <Col md={6}>
              <div className="feature-card">
                <p>
                  <strong>Smart Assessment</strong>
                  <br />
                  MCQ-based aptitude test
                </p>

                <p>
                  <strong>AI Recommendations</strong>
                  <br />
                  Personalized career matches
                </p>

                <p>
                  <strong>Learning Roadmap</strong>
                  <br />
                  Step-by-step skill development
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-2">
            Why Choose Career Compass?
          </h2>

          <p className="text-center text-muted mb-4">
            Comprehensive career guidance powered by explainable AI
          </p>

          <Row>
            {[
              "Interest Mapping",
              "Explainable AI",
              "Learning Paths",
              "Diverse Careers",
              "Skill Assessment",
              "Salary Insights",
            ].map((item, index) => (
              <Col md={4} className="mb-4" key={index}>
                <div className="feature-card">
                  <h6>{item}</h6>
                  <p className="text-muted small">
                    Personalized insights to guide your career journey.
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps">
        <Container>
          <h2 className="text-center mb-4">How It Works</h2>

          <Row className="text-center">
            <Col>
              <div className="step-circle">1</div>
              <p className="mt-2">Create Profile</p>
            </Col>

            <Col>
              <div className="step-circle">2</div>
              <p className="mt-2">Take Assessment</p>
            </Col>

            <Col>
              <div className="step-circle">3</div>
              <p className="mt-2">Get Results</p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;