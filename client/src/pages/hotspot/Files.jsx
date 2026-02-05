import React, { useEffect, useState } from "react";
import { Table, Spinner, Card } from "react-bootstrap";

function Files() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch hotspot files from backend
  const fetchFiles = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/hotspot/files");
      const data = await res.json();
      setFiles(data.files || []);
    } catch (err) {
      console.error("Failed to fetch hotspot files:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading Hotspot files...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="mb-5">HOTSPOT FILES  </h2>

      <Card>
        <Card.Body>
          {files.length === 0 ? (
            <p>No hotspot files found</p>
          ) : (
            <Table striped hover responsive>
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {files.map((file, idx) => (
                  <tr key={idx}>
                    <td>{file.name}</td>
                    <td>{file.type}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default Files;
