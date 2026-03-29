import { Card, Form, Button, Row, Col } from "react-bootstrap";

function InvoiceForm() {
  return (
    <div
      style={{
        background: "#f4f6fb",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="shadow-sm border-0 rounded-4">
            <Card.Body className="p-4">

              <h4 className="fw-bold mb-4 text-center">
                Create Invoice
              </h4>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Client Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter client name"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email address"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter amount"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Status</Form.Label>
                  <Form.Select>
                    <option>Paid</option>
                    <option>Pending</option>
                    <option>Overdue</option>
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button
                    type="submit"
                    variant="primary"
                    className="rounded-pill"
                  >
                    Create Invoice
                  </Button>
                </div>
              </Form>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default InvoiceForm;