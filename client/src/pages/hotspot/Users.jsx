import React, { useEffect, useState, useMemo } from "react";
import { Table, Spinner, Badge, Card, Pagination, Form, InputGroup, Button } from "react-bootstrap";

function Users() {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10; // users per page

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/hotspot/users/all");
      const data = await res.json();
      setUsers(data.users || []);
      setTotalUsers(data.total_users || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    const interval = setInterval(fetchUsers, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const formatBytes = (bytes) => {
    if (bytes >= 1e9) return (bytes / 1e9).toFixed(2) + " GB";
    if (bytes >= 1e6) return (bytes / 1e6).toFixed(2) + " MB";
    if (bytes >= 1e3) return (bytes / 1e3).toFixed(2) + " KB";
    return bytes + " B";
  };

  const disabledBadge = (disabled) =>
    disabled ? <Badge bg="danger">Yes</Badge> : <Badge bg="success">No</Badge>;

  // Filtering
  const filteredUsers = useMemo(() => {
    return users.filter(
      u =>
        u.username.toLowerCase().includes(filter.toLowerCase()) ||
        (u.ip_address && u.ip_address.toLowerCase().includes(filter.toLowerCase())) ||
        (u.mac_address && u.mac_address.toLowerCase().includes(filter.toLowerCase()))
    );
  }, [users, filter]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // PRINT FUNCTION
  const handlePrint = () => {
    const printContent = document.getElementById("users-table");
    const WinPrint = window.open("", "", "width=900,height=650");
    WinPrint.document.write('<html><head><title>Hotspot Users</title>');
    WinPrint.document.write('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css">');
    WinPrint.document.write('</head><body>');
    WinPrint.document.write(printContent.outerHTML);
    WinPrint.document.write('</body></html>');
    WinPrint.document.close();
    WinPrint.focus();
    WinPrint.print();
    WinPrint.close();
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading Hotspot users...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="mb-3">ALL HOTSPOT USERS</h2>
      <p>TOTAL HOTSPOT USERS: <strong>{totalUsers}</strong></p>

      {/* Filter Input */}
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

      <Button variant="success" className="mb-3" onClick={handlePrint}>
        🖨 Print Users
      </Button>

      <Card>
        <Card.Body>
          {filteredUsers.length === 0 ? (
            <p>No hotspot users found</p>
          ) : (
            <>
              <div id="users-table">
                <Table striped hover responsive>
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>IP Address</th>
                      <th>MAC Address</th>
                      <th>RX Bytes</th>
                      <th>TX Bytes</th>
                      <th>Profile</th>
                      <th>Disabled</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user, index) => (
                      <tr key={index}>
                        <td>{user.username}</td>
                        <td>{user.ip_address}</td>
                        <td>{user.mac_address}</td>
                        <td>{formatBytes(user.rx_bytes)}</td>
                        <td>{formatBytes(user.tx_bytes)}</td>
                        <td>{user.profile || "N/A"}</td>
                        <td>{disabledBadge(user.disabled)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination className="justify-content-center mt-3">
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

export default Users;
