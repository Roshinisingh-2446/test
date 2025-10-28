import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Badge,
  Offcanvas,
  Button,
  Collapse,
  NavDropdown,
} from "react-bootstrap";
import { Search, Cart, Person } from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const Header = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <>
      {/* fixed="top" */}
      {/* Desktop Header */}
      <Navbar
        variant="dark"
        bg="dark"
        expand="lg"
        className="py-3 sticky-top" // Added sticky-top class for fixing the navbar
        style={{ position: "sticky", top: 0, zIndex: 1000 }} // inline styles for sticky effect
      >
        <Container fluid>
          <Navbar.Brand
            as={Link}
            to="/"
            className="d-flex align-items-center gap-2"
          >
            <img
              src="https://static.vecteezy.com/system/resources/previews/045/651/864/original/city-walk-icon-3d-illustration-from-outdoor-recreation-collection-creative-city-walk-3d-icon-for-web-design-templates-infographics-and-more-vector.jpg"
              alt="Logo"
              width="30"
              height="30"
              className="rounded-circle"
            />
            <div className="d-flex flex-column lh-sm">
              <span className="fw-semibold text-uppercase fs-6 mt-2">
                City Walk Rugs
              </span>
              <small className="text-muted" style={{ fontSize: "0.6rem" }}>
                Handmade and Handknotted Carpets from India
              </small>
            </div>
          </Navbar.Brand>

          <Button
            variant="dark"
            onClick={() => setShowOffcanvas(true)}
            className="d-lg-none"
          >
            &#9776;
          </Button>

          <Nav className="d-none d-lg-flex mx-auto text-uppercase gap-3 fw-light align-items-center">
            <Nav.Link as={Link} to="/">
              Rugs on Sale
            </Nav.Link>
            <NavDropdown
              title="Shop"
              id="shop-dropdown"
              className="custom-dropdown"
            >
              <NavDropdown.Item as={Link} to="/shop/hand-loom">
                Handloom
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/shop/knotted">
                Knotted
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/shop/tufted">
                Tufted
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/shop/shaggy-dari">
                Shaggy Dari
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/shop/jute-dari">
                Jute Dari
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/shop/belgium">
                Belgium
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/shop/wool-dari">
                Wool Dari
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/projects">
              Projects
            </Nav.Link>
            <Nav.Link as={Link} to="/custom-bespoke">
              Custom & Bespoke
            </Nav.Link>
            <Nav.Link as={Link} to="/wall-installations">
              Wall Installations
            </Nav.Link>
            <Nav.Link as={Link} to="/about-us">
              About Us
            </Nav.Link>
            <Nav.Link as={Link} to="/know-more">
              Know More
            </Nav.Link>
          </Nav>

          <div className="d-none d-lg-flex align-items-center gap-3 ms-auto text-white">
            <Search size={18} className="cursor-pointer" />
            <div className="position-relative">
              <Cart size={18} className="cursor-pointer" />
            </div>
            <Person size={18} className="cursor-pointer" />
          </div>
        </Container>
      </Navbar>

      {/* Mobile Sidebar */}
      <Offcanvas
        show={showOffcanvas}
        onHide={() => setShowOffcanvas(false)}
        placement="start"
        className="bg-white"
      >
        <Offcanvas.Header closeButton className="bg-dark text-light">
          <Offcanvas.Title className="text-light">
            <img
              src="https://static.vecteezy.com/system/resources/previews/045/651/864/original/city-walk-icon-3d-illustration-from-outdoor-recreation-collection-creative-city-walk-3d-icon-for-web-design-templates-infographics-and-more-vector.jpg"
              alt="Logo"
              width="30"
              height="30"
              className="rounded-circle me-2"
            />
            City Walk Rugs
          </Offcanvas.Title>
          <style>
            {`
              .offcanvas-header .btn-close {
                filter: invert(1);
              }
            `}
          </style>
        </Offcanvas.Header>
        <Offcanvas.Body className="fs-3 sofia-font">
          <Nav className="flex-column text-capitalize ">
            <Nav.Link
              as={Link}
              to="/"
              onClick={() => setShowOffcanvas(false)}
              className="text-dark"
            >
              Rugs on Sale
            </Nav.Link>
            <div>
              <div
                className="d-flex justify-content-between align-items-center px-3 py-2"
                onClick={() => toggleDropdown("shop")}
                style={{ cursor: "pointer" }}
              >
                <span>Shop</span>
                <span>{openDropdown === "shop" ? "-" : "+"}</span>
              </div>
              <Collapse in={openDropdown === "shop"}>
                <div className="ps-4">
                  <Nav.Link
                    as={Link}
                    to="/shop/hand-loom"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Handloom
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    to="/shop/knotted"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Knotted
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    to="/shop/tufted"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Tufted
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    to="/shop/shaggy-dari"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Shaggy Dari
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    to="/shop/jute-dari"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Jute Dari
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    to="/shop/belgium"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Belgium
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    to="/shop/wool-dari"
                    onClick={() => setShowOffcanvas(false)}
                    className="text-dark"
                  >
                    Wool Dari
                  </Nav.Link>
                </div>
              </Collapse>
            </div>
            <Nav.Link
              as={Link}
              to="/projects"
              className="text-dark"
              onClick={() => setShowOffcanvas(false)}
            >
              Projects
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/custom-bespoke"
              className="text-dark"
              onClick={() => setShowOffcanvas(false)}
            >
              Custom & Bespoke
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/wall-installations"
              className="text-dark"
              onClick={() => setShowOffcanvas(false)}
            >
              Wall Installations
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about-us"
              className="text-dark"
              onClick={() => setShowOffcanvas(false)}
            >
              AboutUs
            </Nav.Link>
            <div className="d-flex align-items-center gap-3 mt-4 ps-3">
              <Search size={18} className="cursor-pointer" />
              <div className="position-relative">
                <Cart size={18} className="cursor-pointer" />
              </div>
              <Person size={18} className="cursor-pointer" />
            </div>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Header;
