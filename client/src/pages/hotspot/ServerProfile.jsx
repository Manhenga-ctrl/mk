
import React, { useEffect, useState } from "react";
import { Table, Spinner, Card, Form, Pagination } from "react-bootstrap";

function HotspotProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [filteredProfiles, setFilteredProfiles] = useState([]);
  const [totalProfiles, setTotalProfiles] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchProfiles = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/hotspot/server/profiles");
      const data = await res.json();
      setProfiles(data.profiles || []);
      setFilteredProfiles(data.profiles || []);
      setTotalProfiles(data.total_profiles || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
    const interval = setInterval(fetchProfiles, 30000); // auto-refresh
    return () => clearInterval(interval);
  }, []);

  // Search filter
  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    const filtered = profiles.filter(
      (p) =>
        (p.name || "").toLowerCase().includes(lowerSearch) ||
        (p.rate_limit || "").toLowerCase().includes(lowerSearch) ||
        (p.address_pool || "").toLowerCase().includes(lowerSearch)
    );
    setFilteredProfiles(filtered);
    setCurrentPage(1); // reset page on search
  }, [search, profiles]);

  // Pagination calculations
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProfiles = filteredProfiles.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProfiles.length / itemsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading Hotspot profiles...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="mb-3">HOTSPOT PROFILES</h2>
      <p>TOTAL PROFILES: <strong>{totalProfiles}</strong></p>

      {/* Search input */}
      <Form.Group className="mb-3" controlId="searchProfiles">
        <Form.Control
          type="text"
          placeholder="Search by name, rate limit, or pool..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form.Group>

      <Card>
        <Card.Body>
          {filteredProfiles.length === 0 ? (
            <p>No hotspot profiles found</p>
          ) : (
            <>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Rate Limit</th>
                    <th>Session Timeout</th>
                    <th>Shared Users</th>
                    <th>Address Pool</th>
                  </tr>
                </thead>
                <tbody>
                  {currentProfiles.map((p, idx) => (
                    <tr key={idx}>
                      <td>{p.name}</td>
                      <td>{p.rate_limit || "Default"}</td>
                      <td>{p.session_timeout || "None"}</td>
                      <td>{p.shared_users || "1"}</td>
                      <td>{p.address_pool || "None"}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Pagination */}
              <Pagination>
                <Pagination.First
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                />
                <Pagination.Prev
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                />
                {[...Array(totalPages)].map((_, i) => (
                  <Pagination.Item
                    key={i + 1}
                    active={currentPage === i + 1}
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </Pagination.Item>
                ))}
                <Pagination.Next
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                />
                <Pagination.Last
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                />
              </Pagination>
            </>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default HotspotProfiles;
