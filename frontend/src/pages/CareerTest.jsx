import React, { useState, useContext } from "react";
import { Container, Card, Button, ProgressBar } from "react-bootstrap";
import questions from "../utils/questions";
import { predictCareer } from "../services/mlService";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/theme.css";

const CareerTest = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useContext(AuthContext);

  // Store answers
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Score structure
  const initialScores = {
    logical: 0,
    creative: 0,
    technical: 0,
    social: 0,
    leadership: 0
  };

  const handleAnswer = (qid, category, value) => {
    setAnswers({
      ...answers,
      [qid]: { category, value }
    });
  };

  const calculateScores = () => {
    let scores = { ...initialScores };

    Object.values(answers).forEach(({ category, value }) => {
      scores[category] += value;
    });

    return scores;
  };

  const handleSubmit = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (Object.keys(answers).length < questions.length) {
      alert("Please answer all questions!");
      return;
    }

    const finalScores = calculateScores();

    const payload = {
      scores: finalScores,
      answers
    };

    try {
      setLoading(true);
      setError("");
      const response = await predictCareer(payload, user.token);
      if (response?.data?.user) {
        updateUser(response.data.user);
      }
      navigate("/Dashboard");
    } catch (error) {
      setError("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-4 mb-5">
      <h2 className="mb-3">Career Aptitude Test</h2>

      <ProgressBar
        now={(Object.keys(answers).length / questions.length) * 100}
        className="mb-4"
      />

      {questions.map((q, index) => (
        <Card className="mb-3" key={q.id}>
          <Card.Body>
            <Card.Title>
              {index + 1}. {q.text}
            </Card.Title>

            {[1, 2, 3, 4, 5].map((val) => (
              <Button
                key={val}
                variant={
                  answers[q.id]?.value === val
                    ? "primary"
                    : "outline-primary"
                }
                className="me-2 mt-2"
                onClick={() =>
                  handleAnswer(q.id, q.category, val)
                }
              >
                {val}
              </Button>
            ))}
          </Card.Body>
        </Card>
      ))}

      {error && <p className="auth-error">{error}</p>}

      <Button
        className="mt-3"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Submit Test"}
      </Button>
    </Container>
  );
};

export default CareerTest;
