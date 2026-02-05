import React, { useEffect, useState, useMemo } from "react";
import { Table, Badge, Alert, Spinner, Card, Form, Pagination, InputGroup, Button } from "react-bootstrap";

function DhcpDevices() {
  const [leases, setLeases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Adjust as needed

  useEffect(() => {
    const fetchLeases = async () => {
      try {
        const res = await fetch("http://10.10.2.240:8000/dhcp/all");
        if (!res.ok) throw new Error("Failed to fetch DHCP leases");

        const data = await res.json();
        setLeases(data.leases || []);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load DHCP devices");
        setLoading(false);
      }
    };

    fetchLeases();
    const interval = setInterval(fetchLeases, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const statusBadge = (status) => {
    switch (status) {
      case "bound":
        return <Badge bg="success">Bound</Badge>;
      case "offered":
        return <Badge bg="warning" text="dark">Offered</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  // FILTERED DATA
  const filteredLeases = useMemo(() => {
    return leases.filter(
      l =>
        l.mac_address.toLowerCase().includes(filter.toLowerCase()) ||
        l.ip_address.toLowerCase().includes(filter.toLowerCase()) ||
        (l.host_name && l.host_name.toLowerCase().includes(filter.toLowerCase()))
    );
  }, [leases, filter]);

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredLeases.length / itemsPerPage);
  const paginatedLeases = filteredLeases.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="p-4 text-center">
        <Spinner animation="border" />
        <div className="mt-2">Loading DHCP devices...</div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="m-4">
        {error}
      </Alert>
    );
  }

  return (
    <div className="p-4">
      <h2 className="mb-4">DHCP DEVICES</h2>

      {/* STATUS LEGEND */}
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>DHCP Status Meaning</Card.Title>
          <ul className="mb-0">
            <li><Badge bg="success">Bound</Badge> – Device accepted and is using the IP</li>
            <li><Badge bg="warning" text="dark">Offered</Badge> – IP offered, not yet accepted</li>
            <li><Badge bg="secondary">Waiting</Badge> – Requested IP, none assigned yet</li>
          </ul>
        </Card.Body>
      </Card>

      {/* FILTER INPUT */}
      <Form className="mb-3">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Filter by MAC, IP, or Host Name..."
            value={filter}
            onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
          />
          <Button variant="outline-secondary" onClick={() => setFilter("")}>Clear</Button>
        </InputGroup>
      </Form>

      {/* TABLE */}
      {paginatedLeases.length === 0 ? (
        <Alert variant="info">No DHCP devices found</Alert>
      ) : (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>MAC Address</th>
                <th>IP Address</th>
                <th>Status</th>
                <th>Host Name</th>
                <th>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {paginatedLeases.map((l, idx) => (
                <tr key={idx}>
                  <td>{l.mac_address}</td>
                  <td>{l.ip_address}</td>
                  <td>{statusBadge(l.status)}</td>
                  <td>{l.host_name || "-"}</td>
                  <td>{l.last_seen || "-"}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <Pagination className="justify-content-center">
              <Pagination.First onClick={() => handlePageChange(1)} disabled={currentPage === 1} />
              <Pagination.Prev onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} />
              {[...Array(totalPages)].map((_, i) => (
                <Pagination.Item
                  key={i + 1}
                  active={i + 1 === currentPage}
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </Pagination.Item>
              ))}
              <Pagination.Next onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} />
              <Pagination.Last onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages} />
            </Pagination>
          )}
        </>
      )}
    </div>
  );
}

export default DhcpDevices;
