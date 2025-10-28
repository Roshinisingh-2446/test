import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import { CheckCircleFill } from "react-bootstrap-icons";
// Import your images (replace with actual paths to your icon files)

export default function Projects() {
  const check = <CheckCircleFill className="text-success me-2" />;

  const projectData = [
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Private_Residence_b1271dc0-3d90-470f-8921-6422f3dfc15e.jpg?v=1746599797",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/ss1.jpg?v=1746599485",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/ss.jpg?v=1746599551",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/rch_3_kitchen.jpg?v=1746599652",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_549.png?v=1668009960",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_529.png?v=1667924687",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_530.png?v=1668006180",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_531.png?v=1668006180",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_532.png?v=1668006180",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_533.png?v=1668006349",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_534.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_535.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_536.png?v=1668006349",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_537.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_538.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_539.png?v=1668006349",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_540.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_541.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },

    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_542.png?v=1668006349",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_543.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_544.png?v=1668006349",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },

    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_545.png?v=1668009960",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_546.png?v=1668009960",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_547.png?v=1668009960",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Texas_USA.jpg?v=1748326490",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Txs_USA.jpg?v=1748326529",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/USA.jpg?v=1748326609",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },

    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/USA_46b60352-637b-4d71-8d8f-a3af8f5de996.jpg?v=1748326653",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/London.png?v=1748326690",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Dubai.png?v=1748326729",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Kolkata_India.jpg?v=1748326785",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Mumbai_India.jpg?v=1748326862",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
  ];

  const collection = [
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Tropical.jpg?v=1667622344",
      title: "Custom made rug for a private residence",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Crossroads_bfea4b01-4895-40c4-9a45-9d17a4c41464.jpg?v=1667622344",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Terrain_8e512a37-bedb-4f85-831e-9c36513f02b0.jpg?v=1667622344",
      title:
        "Our beautiful handwoven rugs adorning the resorts of The Six Senses Resort at The Red Sea",
    },
  ];

  const features = [
    {
      icon: "https://carpetcouture.com/cdn/shop/files/icon5_400x.png?v=1671696137",
      text: "Wide range of colours",
    },
    {
      icon: "https://carpetcouture.com/cdn/shop/files/icon4_400x.png?v=1671696129",
      text: "Cost effective & Good quality",
    },
    {
      icon: "https://carpetcouture.com/cdn/shop/files/icon3_400x.png?v=1671696123",
      text: "Seamless process for ordering a custom made carpet",
    },
    {
      icon: "https://carpetcouture.com/cdn/shop/files/icon2_400x.png?v=1671696115",
      text: "Informed team of Carpet Experts",
    },
    {
      icon: "https://carpetcouture.com/cdn/shop/files/icon1_400x.png?v=1671696108",
      text: "Unique Designs",
    },
  ];

  
  return (
    <div className="container-fluid p-0 m-0 overflow-hidden">
      {" "}
      {/* ✅ Prevent overflow */}
      {/* Fullscreen Banner Image */}
      <div className="row g-0">
        <div className="col-12">
          <img
            src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Banner_image_for_Projects_and_portfolio-1_0ed24d8c-b852-4dd5-b737-087e7f6c62d7.jpg?v=1668615256"
            className="img-fluid w-100"
            alt="Project Banner"
            style={{ height: "100vh", objectFit: "cover", overflow: "hidden" }} // ✅ Added overflow: hidden
          />
        </div>
      </div>
      {/* Content Section */}
      <Row className="justify-content-center px-3 py-5 mx-auto sofia-font ">
        <Col lg={12}>
          <h2 className="text-center mb-4">
            WHY TOP HOSPITALITY BRANDS TRUST CARPET COUTURE BY RASHI
          </h2>

          <ul className="list-unstyled">
            <li className="mb-3">
              {check} <strong>Proven Experience:</strong> Over 120 hotel
              projects completed in India and across the globe.
            </li>
            <li className="mb-3">
              {check} <strong>Uncompromising Quality:</strong> Our carpets carry
              certifications from Bureau Veritas and SGS, meeting the highest
              international benchmarks.
            </li>
            <li className="mb-3">
              {check} <strong>Safety & Performance Ratings:</strong> High
              ratings for flammability, color fastness, and moth-proofing make
              our carpets ideal for high-traffic hospitality spaces.
            </li>
            <li className="mb-3">
              {check} <strong>Custom Design Expertise:</strong> From grand
              lobbies and ballrooms to guest rooms and corridors, we create
              site-specific patterns, textures, and color palettes that reflect
              your brand identity.
            </li>
            <li className="mb-3">
              {check} <strong>Made in India, Designed for the World:</strong>{" "}
              Each rug is proudly handcrafted in India by skilled artisans,
              combining heritage techniques with cutting-edge technology.
            </li>
          </ul>

          <h5 className="mt-5 fw-bold">Applications in Hospitality Spaces</h5>
          <p>Our tailored carpet and rug solutions are designed for:</p>
          <ul>
            <li> Hotel Lobbies & Reception Areas</li>
            <li> Guest Rooms & Suites</li>
            <li> Banquet Halls & Ballrooms</li>
            <li> Conference Rooms</li>
            <li> Corridors & Elevators</li>
            <li> Spas, Restaurants & Lounges</li>
          </ul>

          <p className="mt-4">
            Whether your project demands plush wall-to-wall carpeting or
            statement area rugs, Carpet Couture by Rashi offers custom solutions
            that meet both aesthetic and performance needs.
          </p>

          <h5 className="mt-5 fw-bold">
            Certified Quality. Sustainable Craftsmanship.
          </h5>
          <p>
            We are committed to sustainable production and ethical
            manufacturing. All our hospitality carpets meet strict industry
            standards and are:
          </p>
          <ul>
            <li> Tested for durability and wear-resistance</li>
            <li> Crafted using eco-friendly dyes and materials</li>
            <li>
              {" "}
              Backed by rigorous quality control and compliance certifications
            </li>
          </ul>

          <h5 className="mt-5 fw-bold">Your Hospitality Design Partner</h5>
          <p>
            At Carpet Couture by Rashi, we don't just manufacture carpets—we
            collaborate with interior designers, architects, and hotel owners to
            bring their vision to life. From concept to installation, our team
            ensures seamless execution, timely delivery, and world-class
            quality.
          </p>

          <h6 className="fw-bold mt-4">
            Ready to elevate your hotel interiors?
          </h6>
          <p>
            Let Carpet Couture by Rashi design a flooring solution that reflects
            your brand’s elegance, functionality, and global standards.
          </p>
        </Col>
      </Row>
      {/* production */}
      <Row className="gx-4 gy-4 justify-content-center sofia-font ">
        {projectData.map((project, idx) => (
          <Col key={idx} xs={12} sm={10} md={6} lg={3}>
            <Card className="border-0 shadow-sm h-100 p-2">
              <Card.Img
                variant="top"
                src={project.image}
                alt={`project-${idx}`}
                style={{ objectFit: "cover", height: "400px" }}
              />
              <Card.Body>
                <Card.Text className="text-center fw-medium">
                  {project.title}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {/* Our in house collection */}
      <Row className="mt-3 sofia-font ">
        <Col lg={2} />
        {/* Center Content - 8 columns */}
        <Col xs={12} lg={8}>
          <p className="text-center fs-2 mb-4">Our in house collection</p>
          <Row className="gx-4 gy-4">
            {collection.map((project, idx) => (
              <Col key={idx} xs={12} sm={6} lg={4}>
                <Card className="border-0 shadow-sm h-100">
                  <Card.Img
                    variant="top"
                    src={project.image}
                    alt={`project-${idx}`}
                    style={{ objectFit: "cover", height: "500px" }}
                  />
                  <Card.Body>
                    <Card.Text className="text-center fw-medium">
                      {project.title}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <div className="text-center">
            <Button className="btn btn-danger px-4 mt-3 mb-2">KNOW MORE</Button>
          </div>
        </Col>
        <Col lg={2} />
      </Row>
      {/* Our USPS */}
      <Row className="justify-content-center text-center sofia-font ">
        <p className="text-center fs-2 mb-4">OUR USPS</p>
        {features.map((feature, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={2} className="mb-4">
            <div className="feature-item d-flex flex-column align-items-center">
              <img
                src={feature.icon}
                alt={feature.text}
                className="img-fluid mb-3"
                style={{ maxWidth: "100px", height: "auto" }} // Adjust size as needed
              />
              <p className="feature-text">{feature.text}</p>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}
