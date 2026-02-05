import React, { useEffect, useState, useMemo } from "react";
import { Table, Spinner, Badge, Card, Pagination, Form, InputGroup, Button } from "react-bootstrap";

function ActiveHotspotUsers() {
  const [activeUsers, setActiveUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("");

  const itemsPerPage = 10; // number of users per page

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/hotspot/active");
        const data = await res.json();
        setActiveUsers(data.active_users || []);
        setTotalUsers(data.total_active_users || 0);
        setLoading(false);
        setCurrentPage(1); // reset to first page on new data
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // auto-refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const disabledBadge = (disabled) =>
    disabled ? <Badge bg="danger">Yes</Badge> : <Badge bg="success">No</Badge>;

  // FILTER DATA
  const filteredUsers = useMemo(() => {
    return activeUsers.filter(user =>
      user.username.toLowerCase().includes(filter.toLowerCase()) ||
      user.ip_address.toLowerCase().includes(filter.toLowerCase()) ||
      user.mac_address.toLowerCase().includes(filter.toLowerCase())
    );
  }, [activeUsers, filter]);

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading active Hotspot users...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="mb-3">ACTIVE HOTSPOT USERS</h2>
      <p>TOTAL  ACTIVE HOTSPOT USERS: <strong>{totalUsers}</strong></p>

      {/* FILTER */}
      <Form className="mb-3">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Filter by Username, IP, or MAC..."
            value={filter}
            onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
          />
          <Button variant="outline-secondary" onClick={() => setFilter("")}>Clear</Button>
        </InputGroup>
      </Form>

      <Card>
        <Card.Body>
          {filteredUsers.length === 0 ? (
            <p>No active users found</p>
          ) : (
            <>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>IP Address</th>
                    <th>MAC Address</th>
                    <th>RX Bytes</th>
                    <th>TX Bytes</th>
                    <th>Uptime</th>
                    <th>Profile</th>
                    <th>Disabled</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map((user, idx) => (
                    <tr key={idx}>
                      <td>{user.username}</td>
                      <td>{user.ip_address}</td>
                      <td>{user.mac_address}</td>
                      <td>{user.rx_bytes}</td>
                      <td>{user.tx_bytes}</td>
                      <td>{user.uptime}</td>
                      <td>{user.profile || "N/A"}</td>
                      <td>{disabledBadge(user.disabled)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Pagination Controls */}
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
        </Card.Body>
      </Card>
    </div>
  );
}

export default ActiveHotspotUsers;
