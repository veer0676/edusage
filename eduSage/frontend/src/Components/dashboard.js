import "../App.css";
import { useEffect, useState } from "react";
import { Card, Row, Col, Table, Container, Badge } from "react-bootstrap";
import Dashmenu from "./dashmenu";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [totalSale, setTotalSale] = useState(0);

  // ================= FETCH ALL DATA =================
  useEffect(() => {
    fetchMembers();
    fetchCourses();
    fetchInvoices();
  }, []);

  const fetchMembers = () => {
    fetch("http://localhost:5000/getteamdata")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.message)) {
          setMembers(data.message);
        }
      });
  };

  const fetchCourses = () => {
    fetch("http://localhost:5000/getcoursedata")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.message)) {
          setCourses(data.message);
        }
      });
  };

  const fetchInvoices = () => {
    fetch("http://localhost:5000/getinvoicedata")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.message)) {
          setInvoices(data.message);

          let sale = 0;
          data.message.forEach((inv) => {
            sale += Number(inv.fee || 0) - Number(inv.discount || 0);
          });

          setTotalSale(sale);
        }
      });
  };

  // ================= MEMBER PERFORMANCE LOGIC =================
  let memberPerformance = {};

  invoices.forEach((inv) => {
    if (inv.referredBy) {
      let sale =
        Number(inv.fee || 0) - Number(inv.discount || 0);

      if (memberPerformance[inv.referredBy]) {
        memberPerformance[inv.referredBy].count += 1;
        memberPerformance[inv.referredBy].totalSale += sale;
      } else {
        memberPerformance[inv.referredBy] = {
          count: 1,
          totalSale: sale,
        };
      }
    }
  });

  let referralArray = [];

  for (let key in memberPerformance) {
    referralArray.push({
      name: key,
      count: memberPerformance[key].count,
      totalSale: memberPerformance[key].totalSale,
    });
  }

  const recentInvoices = [...invoices].slice(-5).reverse();
  const recentCourses = [...courses].slice(-5).reverse();

  return (
    <div style={{ background: "#f4f6fb", minHeight: "100vh" }}>
      {/* HEADER */}
      <Header
        title={
          <img
            src={require("../Components/computer11.jpg.png")}
            alt="Logo"
            width="45"
            height="45"
            className="rounded-circle shadow-sm"
          />
        }
      />

      <div className="d-flex">
        {/* SIDEBAR */}
        <div
          style={{
            width: "240px",
            background: "#ffffff",
            minHeight: "100vh",
            boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
          }}
        >
          <Dashmenu />
        </div>

        {/* MAIN CONTENT */}
        <Container fluid className="p-4">
          {/* ================= STATS CARDS ================= */}
          <Row className="g-4 mb-4">
            <Col md={3}>
              <Card
                className="shadow-sm border-0 rounded-4 h-100"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/teammember")}
              >
                <Card.Body>
                  <small className="text-muted">
                    Total Members
                  </small>
                  <h3 className="fw-bold mt-2">
                    {members.length}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card
                className="shadow-sm border-0 rounded-4 h-100"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/courses")}
              >
                <Card.Body>
                  <small className="text-muted">
                    Total Categories
                  </small>
                  <h3 className="fw-bold mt-2">
                    {courses.length}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card
                className="shadow-sm border-0 rounded-4 h-100"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/invoice")}
              >
                <Card.Body>
                  <small className="text-muted">
                    Total Sale
                  </small>
                  <h3 className="fw-bold mt-2">
                    ₹ {totalSale}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card
                className="shadow-sm border-0 rounded-4 h-100"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/invoice")}
              >
                <Card.Body>
                  <small className="text-muted">
                    Total Invoices
                  </small>
                  <h3 className="fw-bold mt-2">
                    {invoices.length}
                  </h3>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* ================= CHARTS ================= */}
          <Row className="g-4 mb-4">
            {/* MEMBER PERFORMANCE */}
            <Col md={6}>
              <Card className="shadow-sm border-0 rounded-4 p-4 h-100">
                <h5 className="mb-4 fw-semibold">
                  Member Performance
                </h5>

                <div className="d-flex align-items-end justify-content-around"
                  style={{ height: "220px" }}>
                  {referralArray.slice(0, 6).map((item, index) => (
                    <div
                      key={index}
                      className="text-center"
                    >
                      <div
                        style={{
                          width: "40px",
                          height:
                            item.totalSale / 100,
                          background:
                            "linear-gradient(180deg,#4e73df,#1cc88a)",
                          borderRadius: "8px",
                          marginBottom: "8px",
                        }}
                      ></div>
                      <small className="d-block">
                        {item.name}
                      </small>
                      <Badge bg="light" text="dark">
                        ₹ {item.totalSale}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>

            {/* DONUT CARD */}
            <Col md={6}>
              <Card className="shadow-sm border-0 rounded-4 p-4 text-center h-100">
                <h5 className="mb-4 fw-semibold">
                  Invoice Distribution
                </h5>

                <div
                  style={{
                    width: "160px",
                    height: "160px",
                    borderRadius: "50%",
                    margin: "0 auto",
                    background:
                      "conic-gradient(#4e73df 75%, #e9ecef 25%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "110px",
                      height: "110px",
                      borderRadius: "50%",
                      background: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "22px",
                    }}
                  >
                    {invoices.length}
                  </div>
                </div>

                <p className="mt-3 text-muted">
                  Total Invoices
                </p>
              </Card>
            </Col>
          </Row>

          {/* ================= RECENT TABLES ================= */}
          <Row className="g-4">
            <Col md={6}>
              <Card className="shadow-sm border-0 rounded-4 p-4 h-100">
                <h5 className="mb-3 fw-semibold">
                  Recent 5 Invoices
                </h5>

                <Table
                  hover
                  responsive
                  className="align-middle"
                  size="sm"
                >
                  <thead className="table-light">
                    <tr>
                      <th>Invoice No</th>
                      <th>Name</th>
                      <th>Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentInvoices.map((inv) => (
                      <tr key={inv.id}>
                        <td>{inv.invoiceNumber}</td>
                        <td>{inv.studentName}</td>
                        <td>₹ {inv.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm border-0 rounded-4 p-4 h-100">
                <h5 className="mb-3 fw-semibold">
                  Recent 5 Products Added
                </h5>

                <Table
                  hover
                  responsive
                  className="align-middle"
                  size="sm"
                >
                  <thead className="table-light">
                    <tr>
                      <th>Course</th>
                      <th>Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentCourses.map((course) => (
                      <tr key={course.id}>
                        <td>{course.course}</td>
                        <td>₹ {course.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default Dashboard;