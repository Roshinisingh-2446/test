import React from "react";
import { Container, Row, Col, Form, InputGroup } from "react-bootstrap";
import {
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  EnvelopeFill,
} from "react-bootstrap-icons";

const Footer = () => {
  const footerStyle = {
    background: "#2b2e31",
    color: "#fff",
    paddingTop: "40px",
    fontFamily: "'Poppins', sans-serif",
    letterSpacing: "0.3px",
  };

  const headingStyle = {
    textTransform: "uppercase",
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "15px",
  };

  const listItemStyle = {
    paddingBottom: "8px",
    fontSize: "14px",
    cursor: "pointer",
  };

  const iconStyle = {
    color: "#fff",
    cursor: "pointer",
  };

  return (
    <footer style={footerStyle}>
      <Container>
        <Row>
          <Col md={3} sm={6} className="mb-4">
            <h6 style={headingStyle}>Quick Links</h6>
            <ul className="list-unstyled">
              <li style={listItemStyle}>Care & Instructions</li>
              <li style={listItemStyle}>Become a Partner</li>
              <li style={listItemStyle}>Locate Our Store</li>
              <li style={listItemStyle}>Sustainability</li>
              <li style={listItemStyle}>Career & Internship</li>
              <li style={listItemStyle}>Privacy Policy</li>
              <li style={listItemStyle}>Contact Us</li>
            </ul>
          </Col>

          <Col md={3} sm={6} className="mb-4">
            <h6 style={headingStyle}>Carpet Couture</h6>
            <ul className="list-unstyled">
              <li style={listItemStyle}>Shop</li>
              <li style={listItemStyle}>Custom & Bespoke</li>
              <li style={listItemStyle}>Wall Installations</li>
              <li style={listItemStyle}>About Us</li>
              <li style={listItemStyle}>Awards & Recognition</li>
              <li style={listItemStyle}>Blogs</li>
              <li style={listItemStyle}>Architects and Interior</li>
            </ul>
          </Col>

          <Col md={2} sm={6} className="mb-4">
            <h6 style={headingStyle}>By Room</h6>
            <ul className="list-unstyled">
              <li style={listItemStyle}>Living Room Carpets</li>
              <li style={listItemStyle}>Abstract Rugs</li>
              <li style={listItemStyle}>Modern Rugs</li>
              <li style={listItemStyle}>Silk Rugs</li>
              <li style={listItemStyle}>Rugs On Sale</li>
            </ul>
          </Col>

          <Col md={2} sm={6} className="mb-4">
            <h6 style={headingStyle}>Our Presence</h6>
            <ul className="list-unstyled">
              <li style={listItemStyle}>Dubai</li>
              <li style={listItemStyle}>Kingdom of Saudi Arabia</li>
              <li style={listItemStyle}>Kolkata Store</li>
              <li style={listItemStyle}>USA</li>
              <li style={listItemStyle}>Qatar</li>
            </ul>
          </Col>

          <Col md={2} sm={12} className="mb-4">
            <h6 style={headingStyle}>Join Our Community</h6>
            <p style={{ fontSize: "14px", marginBottom: "12px" }}>
              Receive 10% off on your next order and be the first to know about
              new launches, exclusive deals, and more.
            </p>
            <InputGroup className="mb-3">
              <Form.Control placeholder="Your e-mail" />
              <InputGroup.Text>
                <EnvelopeFill />
              </InputGroup.Text>
            </InputGroup>
            <div className="d-flex gap-3 mt-2">
              <a href="https://www.facebook.com/Citywalkrugs?rdid=XIiNsqBJ7P3vFckJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DBxpR56jR%2F#"
                target="_blank"
                rel="noopener noreferrer"
              ><Facebook size={20} style={iconStyle} /></a>
              <a href="https://www.instagram.com/citywalkrugs/?utm_source=qr&igsh=MTczMGh5Y251OGZuYg%3D%3D#"
                target="_blank"
                rel="noopener noreferrer"
              ><Instagram size={20} style={iconStyle} /></a>
              <a
                href="https://www.linkedin.com/in/hayate-kawish-b37a10374?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
              ><Linkedin size={20} style={iconStyle} /></a>
            </div>
          </Col>
        </Row>
        <hr style={{ borderColor: "#444" }} />
        <div
          className="text-center pb-3"
          style={{ fontSize: "14px", color: "#aaa" }}
        >
          2025 © Carpet Couture
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
