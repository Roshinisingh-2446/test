import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import CountUp from "react-countup";

const OurNumbers = () => {
  const stats = [
    {
      end: 25000,
      suffix: "+",
      label: "Total square meters of carpets made annually",
    },
    { end: 95000, suffix: "", label: "Total Kgs of Yarns used" },
    { end: 5885, suffix: "", label: "Total designs made so far" },
    { end: 63, suffix: "", label: "Total number of cities covered" },
  ];

  return (
    <section className="numbers-section bg-light text-center py-5">
      <h2 className="mb-5 section-title">OUR NUMBERS</h2>
      <Container>
        <Row className="justify-content-center">
          {stats.map((stat, idx) => (
            <Col key={idx} xs={12} sm={6} md={3} className="mb-4">
              <div className="number-box">
                <h1 className="display-4 fw-bold">
                  <CountUp end={stat.end} duration={2.5} suffix={stat.suffix} />
                </h1>
                <p className="text-muted sofia-font">{stat.label}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default OurNumbers;
