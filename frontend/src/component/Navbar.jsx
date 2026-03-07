import React, { useContext, useState, useEffect } from "react";
import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const AppNavbar = () => {

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ Dark mode state INSIDE component
  const [dark, setDark] = useState(false);

  // ✅ Apply class to body
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
          Career Compass AI
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center">

            {user && (
              <>
                <Nav.Link as={Link} to="/Dashboard">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/career-test">Test</Nav.Link>
                <Nav.Link as={Link} to="/career-detail">Explore</Nav.Link>
                <Nav.Link as={Link} to="/career-chat">Ask AI</Nav.Link>
                <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
              </>
            )}

            {!user && (
              <>
                <Button as={Link} to="/login" variant="outline-primary" className="ms-3">
                  Login
                </Button>

                <Button as={Link} to="/signup" className="ms-2 primary-btn">
                  Sign Up
                </Button>
              </>
            )}

            {/* ✅ Dark Mode Toggle */}
            <Button
              variant="outline-dark"
              className="ms-3"
              onClick={() => setDark(!dark)}
            >
              {dark ? "☀ Light" : "🌙 Dark"}
            </Button>

            {user && (
              <div className="ms-3 d-flex align-items-center">
                <span className="me-3">Welcome, {user.name}</span>
                <Button variant="outline-secondary" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
