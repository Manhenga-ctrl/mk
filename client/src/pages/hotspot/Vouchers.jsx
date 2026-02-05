import React, { useEffect, useState } from "react";
import { Spinner, Button, Form, InputGroup } from "react-bootstrap";

function Vouchers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/hotspot/users/all");
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handlePrint = () => {
    const printContent = document.getElementById("voucher-cards");
    const WinPrint = window.open("", "", "width=900,height=650");
    WinPrint.document.write('<html><head><title>Voucher Print</title>');
    WinPrint.document.write('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css">');
    WinPrint.document.write('<style>@media print {.voucher-card { page-break-inside: avoid; margin-bottom: 10px; }}</style>');
    WinPrint.document.write('</head><body>');
    WinPrint.document.write(printContent.outerHTML);
    WinPrint.document.write('</body></html>');
    WinPrint.document.close();
    WinPrint.focus();
    WinPrint.print();
    WinPrint.close();
  };

  const filteredUsers = users.filter(
    u =>
      u.username.toLowerCase().includes(filter.toLowerCase()) ||
      (u.profile && u.profile.toLowerCase().includes(filter.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading Hotspot users...</p>
      </div>
    );
  }

  return (
    <div className="container p-4">
      <h3 className="mb-3 text-center">VOUCHERS</h3>

      {/* Filter */}
      <Form className="mb-3">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Filter by voucher code or profile..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <Button variant="outline-secondary" onClick={() => setFilter("")}>
            Clear
          </Button>
        </InputGroup>
      </Form>

      {/* Print Button */}
      <Button className="mb-3" onClick={handlePrint}>
        🖨 Print Vouchers
      </Button>

      {/* Voucher Cards */}
      <div id="voucher-cards" className="d-flex flex-wrap gap-3">
        {filteredUsers.map((user, idx) => (
          <div
            key={idx}
            className="voucher-card border p-3 shadow-sm"
            style={{
              width: "200px",
              height: "120px",
              borderRadius: "8px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              textAlign: "center",
              backgroundColor: "#fdfdfd"
            }}
          >
            <strong style={{ fontSize: "1.2rem" }}>{user.username}</strong>
    
            <span>Profile: {user.profile || "default"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vouchers;
