import { Card, Nav } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

function Dashmenu() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", path: "/" },
     { label: "Students", path: "/students" },
     { label: "Courses", path: "/courses" },
    { label: "Team Member", path: "/teammember" },
    
   
  ];

  return (
    <Card
      className="border-0 rounded-0 shadow-sm h-100"
      style={{
        minHeight: "100vh",
        background: "#ffffff",
      }}
    >
      <Card.Body className="p-3">

        {/* Sidebar Title */}
        <div className="mb-4">
          <h5 className="fw-bold text-center mb-0">
            Admin Panel
          </h5>
          <hr />
        </div>

        {/* Navigation Links */}
        <Nav className="flex-column">

          {menuItems.map((item, index) => (
            <Nav.Link
              key={index}
              onClick={() => navigate(item.path)}
              className={`mb-2 rounded-3 px-3 py-2 fw-semibold ${
                location.pathname === item.path
                  ? "bg-primary text-white"
                  : "text-dark"
              }`}
              style={{
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {item.label}
            </Nav.Link>
          ))}

        </Nav>

      </Card.Body>
    </Card>
  );
}

export default Dashmenu;