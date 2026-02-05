import { useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Form from "react-bootstrap/Form";

function Navbars() {
  const [filter, setFilter] = useState("");

  const hotspotLinks = [
    { label: "Active Users", href: "/hotspot/active" },
    { label: "Hotspot Users", href: "/hotspot/users" },
    { label: "Create User", href: "/hotspot/create" },
    { label: "IP Bindings", href: "/hotspot/ip-bindings" },
    { label: "Profiles", href: "/hotspot/server/profiles" },
    { label: "Vouchers", href: "/hotspot/vouchers" },
  ];

  const serverLinks = [
    { label: "File Server", href: "/files" },
    { label: "Embedded Page", href: "/embedded" },
  ];

  const match = (text) =>
    text.toLowerCase().includes(filter.toLowerCase());

  return (
    <>
      <style>{`
        .custom-navbar {
          background: linear-gradient(90deg, #0f2027, #203a43, #2c5364);
          box-shadow: 0 2px 10px rgba(0,0,0,0.4);
        }

        .custom-brand {
          font-weight: 700;
          font-size: 1.4rem;
          color: #00d1ff !important;
        }

        .custom-nav-link,
        .custom-dropdown .dropdown-toggle {
          color: #dcdcdc !important;
          font-weight: 500;
          border-radius: 6px;
          padding: 0.45rem 0.8rem;
        }

        .custom-dropdown .dropdown-menu {
          background-color: #1e293b;
          border: none;
        }

        .custom-dropdown .dropdown-item {
          color: #dcdcdc;
        }

        .custom-dropdown .dropdown-item:hover {
          background-color: rgba(0,209,255,0.15);
          color: #00d1ff;
        }

        .filter-input {
          background-color: #0f172a;
          border: 1px solid #334155;
          color: #e5e7eb;
        }

        .filter-input::placeholder {
          color: #94a3b8;
        }
      `}</style>

      <Navbar expand="lg" variant="dark" className="custom-navbar">
        <Container>
          <Navbar.Brand href="/" className="custom-brand">
            Mikrotik
          </Navbar.Brand>

          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link href="/" className="custom-nav-link">
                Home
              </Nav.Link>

              <Nav.Link href="/dhcp/clients" className="custom-nav-link">
                DHCP Devices
              </Nav.Link>

              {/* Hotspot Dropdown */}
              <NavDropdown title="Hotspot" className="custom-dropdown">
                {hotspotLinks
                  .filter((l) => match(l.label))
                  .map((l) => (
                    <NavDropdown.Item key={l.href} href={l.href}>
                      {l.label}
                    </NavDropdown.Item>
                  ))}
                {hotspotLinks.filter((l) => match(l.label)).length === 0 && (
                  <NavDropdown.Item disabled>
                    No results
                  </NavDropdown.Item>
                )}
              </NavDropdown>

              {/* Server Dropdown */}
              <NavDropdown title="Server" className="custom-dropdown">
                {serverLinks
                  .filter((l) => match(l.label))
                  .map((l) => (
                    <NavDropdown.Item key={l.href} href={l.href}>
                      {l.label}
                    </NavDropdown.Item>
                  ))}
                {serverLinks.filter((l) => match(l.label)).length === 0 && (
                  <NavDropdown.Item disabled>
                    No results
                  </NavDropdown.Item>
                )}
              </NavDropdown>
            </Nav>

            {/* FILTER INPUT */}
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Filter menu…"
                className="filter-input"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Navbars;
