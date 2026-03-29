// import { Button } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";

import { Container } from "react-bootstrap";

function Header({ title }) {
  // const navigate = useNavigate();

  // const handleLogout = () => {
  //   navigate("/Login");
  // };

  return (
    <div
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #e9ecef",
        padding: "12px 0",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Container fluid>
        <div
          className="d-flex justify-content-between align-items-center"
        >
          {/* LEFT SIDE (Logo / Title) */}
          <div className="d-flex align-items-center">
            <div className="me-3">
              {title}
            </div>
            <h1 className="text-2xl font-bold tracking-wide">
  <span className="text-gray-800">edu</span>
  <span className="text-blue-600">Blue</span>
</h1>
          </div>

          {/* RIGHT SIDE (User Info) */}
          <div className="d-flex align-items-center">
            <span className="text-muted fw-medium me-3">
              Welcome, Admin
            </span>

            {/* Uncomment when needed */}
            {/*
            <Button
              variant="outline-danger"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
            */}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Header;