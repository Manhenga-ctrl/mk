import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function IpBinding() {
  const [bindings, setBindings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search & filters
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetch("http://localhost:8000/hotspot/ip-bindings")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch IP bindings");
        return res.json();
      })
      .then((data) => {
        setBindings(data.bindings || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Apply search & filters
  const filteredBindings = bindings.filter((b) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      b.ip?.toLowerCase().includes(searchText) ||
      b.mac?.toLowerCase().includes(searchText) ||
      b.comment?.toLowerCase().includes(searchText);

    const matchesType =
      typeFilter === "all" || b.type === typeFilter;

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && !b.disabled) ||
      (statusFilter === "disabled" && b.disabled);

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="container mt-4">
      <h3 className="mb-3">HOTSPOT IP BINDING</h3>

      {/* Search & Filters */}
      <div className="card p-3 mb-3 shadow-sm">
        <div className="row g-2">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search IP, MAC, or Comment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="bypassed">Bypassed</option>
              <option value="blocked">Blocked</option>
              <option value="regular">Regular</option>
            </select>
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="disabled">Disabled</option>
            </select>
          </div>
        </div>
      </div>

      {loading && (
        <div className="alert alert-secondary">Loading IP bindings...</div>
      )}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!loading && !error && (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>IP Address</th>
                <th>MAC Address</th>
                <th>Type</th>
                <th>Comment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredBindings.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No matching IP bindings
                  </td>
                </tr>
              )}

              {filteredBindings.map((b, index) => (
                <tr key={b.id || index}>
                  <td>{index + 1}</td>
                  <td>{b.ip || "-"}</td>
                  <td>{b.mac || "-"}</td>
                  <td>
                    <span
                      className={`badge ${
                        b.type === "bypassed"
                          ? "bg-success"
                          : b.type === "blocked"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}
                    >
                      {b.type}
                    </span>
                  </td>
                  <td>{b.comment || "-"}</td>
                  <td>
                    {b.disabled ? (
                      <span className="badge bg-warning text-dark">
                        Disabled
                      </span>
                    ) : (
                      <span className="badge bg-primary">
                        Active
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default IpBinding;
