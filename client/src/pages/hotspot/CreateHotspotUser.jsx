import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function BulkCreateHotspotUsers() {
  const [count, setCount] = useState(10);
  const [profile, setProfile] = useState("default");
  const [prefix, setPrefix] = useState("v");
  const [passwordLength, setPasswordLength] = useState(6);
  const [defaultPassword, setDefaultPassword] = useState("");
  const [useDefaultPassword, setUseDefaultPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [users, setUsers] = useState([]);

  // Hard-coded profiles
  const profiles = ["default", "premium", "vip"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Creating users...");
    setUsers([]);

    try {
      const response = await fetch(
        "http://localhost:8000/hotspot/users/bulk-create",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            count,
            profile,
            username_prefix: prefix,
            password_length: passwordLength,
            default_password: useDefaultPassword ? defaultPassword : undefined
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to create users");
      }

      setUsers(data.users || []);
      setStatus(`✅ ${data.created} users created successfully`);

    } catch (error) {
      setStatus(`❌ ${error.message}`);
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4">BULK HOTSPOT USER CREATION</h3>

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4">
        <div className="row">
          <div className="col-md-4 mb-3">
            <label className="form-label">Number of Users</label>
            <input
              type="number"
              className="form-control"
              value={count}
              min="1"
              max="500"
              onChange={(e) => setCount(Number(e.target.value))}
              required
            />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Profile</label>
            <select
              className="form-select"
              value={profile}
              onChange={(e) => setProfile(e.target.value)}
            >
              {profiles.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Username Prefix</label>
            <input
              type="text"
              className="form-control"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Password Length (auto)</label>
            <input
              type="number"
              className="form-control"
              value={passwordLength}
              min="4"
              max="12"
              onChange={(e) => setPasswordLength(Number(e.target.value))}
              disabled={useDefaultPassword}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Use Default Password?</label>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Enter default password"
                value={defaultPassword}
                onChange={(e) => setDefaultPassword(e.target.value)}
                disabled={!useDefaultPassword}
              />
              <span className="input-group-text">
                <input
                  type="checkbox"
                  checked={useDefaultPassword}
                  onChange={(e) => setUseDefaultPassword(e.target.checked)}
                />
              </span>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Generate Users
        </button>
      </form>

      {status && (
        <div className="alert alert-info text-center">{status}</div>
      )}

      {/* RESULTS TABLE */}
      {users.length > 0 && (
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="mb-3">Generated Users</h5>

            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Profile</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{u.username}</td>
                    <td>{u.password}</td>
                    <td>{u.profile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default BulkCreateHotspotUsers;
