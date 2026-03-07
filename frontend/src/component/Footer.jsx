import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-white border-top mt-5">
      <Container className="text-center py-4">
        <p className="mb-1 fw-bold">Career Compass AI</p>
        <p className="text-muted mb-0">
          AI-powered career guidance for students © 2026
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
