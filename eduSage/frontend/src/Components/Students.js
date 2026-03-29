import "../App.css";
import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Card,
  Container,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
import Dashmenu from "./dashmenu";
import Header from "./Header";

function Students() {
  const [member, setMember] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [selectedMember, setSelectedMember] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    course:"",
    fee:"",
    refferedBy:""
  });

  const [newMember, setNewMember] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    course:"",
    fee:"",
    refferedBy:""
  });

  // ================= FETCH MEMBERS =================
  const fetchMember = () => {
    fetch("http://localhost:3000/getstdata")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.message)) {
          setMember(data.message);
        } else {
          setMember([]);
        }
      })
      .catch((err) => console.error("Fetch Error:", err));
  };

  useEffect(() => {
    fetchMember();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setNewMember({ ...newMember, [e.target.id]: e.target.value });
  };

  const handleEditChange = (e) => {
    setSelectedMember({
      ...selectedMember,
      [e.target.id]: e.target.value,
    });
  };

  // ================= ADD MEMBER =================
  const handleAddRecord = () => {
    const memberToSend = {
      ...newMember,
      id: Number(newMember.id),
    };

    fetch("http://localhost:3000/insertstdata", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(memberToSend),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchMember();
        setShowModal(false);
        setNewMember({
          id: "",
    name: "",
    email: "",
    phone: "",
    course:"",
    fee:"",
    refferedBy:""
        });
      })
      .catch((err) => console.error("Insert Error:", err));
  };

  // ================= DELETE MEMBER =================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?"))
      return;

    try {
      const res = await fetch(
        `http://localhost:3000/deletestdata/${id}`,
        { method: "DELETE" }
      );

      const data = await res.json();
      alert(data.message);
      fetchMember();
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Delete failed");
    }
  };

  // ================= VIEW MEMBER =================
  const handleView = (mem) => {
    setSelectedMember(mem);
    setIsEditing(false);
    setShowViewModal(true);
  };

  // ================= SAVE EDIT =================
  const handleSaveEdit = () => {
    const updateMember = {
      ...selectedMember,
      id: Number(selectedMember.id),
    };

    fetch(
      `http://localhost:3000/updatestdata/${updateMember.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateMember),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchMember();
        setShowViewModal(false);
        setIsEditing(false);
      })
      .catch((err) => console.error("Update Error:", err));
  };

  // ================= UI =================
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
            minHeight: "100vh",
            background: "#ffffff",
            boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
          }}
        >
          <Dashmenu />
        </div>

        {/* MAIN CONTENT */}
        <Container fluid className="p-4">
          <Row>
            <Col>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h4 className="fw-bold mb-1">
                        Students
                      </h4>
                      <small className="text-muted">
                        Total Students:{" "}
                        <Badge bg="secondary">
                          {member.length}
                        </Badge>
                      </small>
                    </div>

                    <Button
                      variant="primary"
                      className="rounded-pill px-4 bg-blue-600"
                      onClick={() => setShowModal(true)}
                    >
                      + Add Member
                    </Button>
                  </div>

                  <div className="table-responsive">
                    <Table
                      hover
                      bordered
                      className="align-middle text-center"
                    >
                      <thead className="table-light">
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Course</th>
                          <th>Fee</th>
                          <th>Ref. By</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {member.length > 0 ? (
                          member.map((mem) => (
                            <tr key={mem.id}>
                              <td>{mem.id}</td>
                              <td className="fw-semibold">
                                {mem.name}
                              </td>
                              <td>{mem.email}</td>
                              <td>{mem.phone}</td>
                               <td>{mem.course}</td>
                                <td>{mem.fee}</td>
                                 <td>{mem.refferedBy}</td>
                              <td>
                                <Button
                                  size="sm"
                                  variant="info"
                                  className="me-2"
                                  onClick={() =>
                                    handleView(mem)
                                  }
                                >
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  variant="danger"
                                  onClick={() =>
                                    handleDelete(mem.id)
                                  }
                                >
                                  Delete
                                </Button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5">
                              No Students available
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ADD MODAL */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        size="lg"
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>ID</Form.Label>
              <Form.Control
                type="number"
                id="id"
                value={newMember.id}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                id="name"
                value={newMember.name}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                id="email"
                value={newMember.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Phone</Form.Label>
              <Form.Control
                id="phone"
                value={newMember.phone}
                onChange={handleChange}
              />
            </Form.Group>
             <Form.Group>
              <Form.Label>Course</Form.Label>
              <Form.Control
                id="course"
                value={newMember.course}
                onChange={handleChange}
              />
            </Form.Group>
             <Form.Group>
              <Form.Label>Fee</Form.Label>
              <Form.Control
                id="fee"
                value={newMember.fee}
                onChange={handleChange}
              />
            </Form.Group>
             <Form.Group>
              <Form.Label>Referred By</Form.Label>
              <Form.Control
                id="refferedBy"
                value={newMember.refferedBy}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddRecord}>
            Save Member
          </Button>
        </Modal.Footer>
      </Modal>

      {/* VIEW / EDIT MODAL */}
      <Modal
        show={showViewModal}
        onHide={() => setShowViewModal(false)}
        centered
        size="lg"
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>Member Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {!isEditing ? (
            <>
              <p><strong>ID:</strong> {selectedMember.id}</p>
              <p><strong>Name:</strong> {selectedMember.name}</p>
              <p><strong>Email:</strong> {selectedMember.email}</p>
              <p><strong>Phone:</strong> {selectedMember.phone}</p>
              <p><strong>Course:</strong> {selectedMember.course}</p>
              <p><strong>Fee:</strong> {selectedMember.fee}</p>
              <p><strong>Referred By:</strong> {selectedMember.refferedBy}</p>
            </>
          ) : (
            <Form>
              <Form.Control
                className="mb-3"
                id="id"
                type="number"
                value={selectedMember.id}
                onChange={handleEditChange}
              />
              <Form.Control
                className="mb-3"
                id="name"
                value={selectedMember.name}
                onChange={handleEditChange}
              />
              <Form.Control
                className="mb-3"
                id="email"
                value={selectedMember.email}
                onChange={handleEditChange}
              />
              <Form.Control
                className="mb-3"
                id="phone"
                value={selectedMember.phone}
                onChange={handleEditChange}
              />
              <Form.Control
                className="mb-3"
                id="course"
                value={selectedMember.course}
                onChange={handleEditChange}
              />
              <Form.Control
                className="mb-3"
                id="fee"
                value={selectedMember.fee}
                onChange={handleEditChange}
              />
              <Form.Control
                className="mb-3"
                id="refferedBy"
                value={selectedMember.refferedBy}
                onChange={handleEditChange}
              />
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          {!isEditing ? (
            <>
              <Button
                variant="warning"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowViewModal(false)}
              >
                Close
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button
                variant="success"
                onClick={handleSaveEdit}
              >
                Save Changes
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Students;