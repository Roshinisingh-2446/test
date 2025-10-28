import React, { useRef } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import OurNumbers from "../OurNumbers";
import Ourjourney from "../Ourjourney";

const collection = [
  {
    image:
      "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_451.png?v=1664708966",
    title:
      "1. We do not cut corners & we always give 100% in-terms of service to our clients.",
  },
  {
    image:
      "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_452.png?v=1664708966",
    title:
      "2. Our team of experts will always give you genuine advice when it comes to dimensions , design , colour & material of your carpet.",
  },
  {
    image:
      "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_453.png?v=1664708966",
    title:
      "3. We are mindful of the timelines we commit and we always strive to deliver before or within the timelines we commit.",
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

export default function KnowMore() {
  const videoRef = useRef(null);

  const handleTogglePlay = () => {
    const video = videoRef.current;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div className="container-fluid">
      <video
        autoPlay
        muted
        loop
        ref={videoRef}
        id="myVideo"
        style={{
          height: "500px",
          width: "100%",
          objectFit: "cover",
          marginTop: "10px",
        }}
      >
        <source
          src="https://mooncart.dexignzone.com/xhtml/images/background/bg-video.mp4"
          type="video/mp4"
        />
      </video>

      <div className="row">
        <div className="col-md-1"></div>
        <div className="col-md-10">
          <p className="text-center fs-1 sofia-font">GET TO KNOW US</p>
          <p className="text-center fs-2 sofia-font text-italic text-danger">
            “A sneak peek into our world of creativity”
          </p>
          <p className="text-center fs-5 sofia-font">
            To fully understand our company one will have to understand the
            various aspects that come with it. To begin with our Lineage &
            History where we share information about the origin of carpets as a
            product and also our founder’s connection with the carpets
          </p>
          <p className="text-center fs-5 sofia-font">
            Talking about carpets and not knowing Bhadohi will be an anomaly so
            we also share snippets about Bhadohi “the city of carpets” with you.
            Further in this fast moving world we talk about the significance of
            anything that is “handmade “& why “handmade” should get all the
            appreciation and importance that it deserves. Lastly we are a group
            of passionate individuals and which is why we have shared our
            thoughts on the future & vision of our company. We hope you enjoy
            getting to know us better!
          </p>
        </div>
        <div className="col-md-1"></div>
      </div>
      <OurNumbers />
      <Ourjourney />
      <Row className="mt-3 sofia-font">
        <Col lg={2} />
        <Col xs={12} lg={8}>
          <p className="text-center fs-1 mb-4">OUR VALUES</p>
          <Row className="gx-4 gy-4">
            {collection.map((project, idx) => (
              <Col key={idx} xs={12} sm={6} lg={4}>
                <div className="h-100">
                  <div style={{ height: "300px" }}>
                    <img
                      src={project.image}
                      alt={`project-${idx}`}
                      style={{
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                      className="img-fluid"
                    />
                  </div>
                  <div className="text-center fw-medium p-3">
                    {project.title}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Col>
        <Col lg={2} />
      </Row>
      {/* Our USPS */}
      <Row className="justify-content-center text-center sofia-font ">
        <p className="text-center fs-1 mb-4 mt-4">OUR USPS</p>
        {features.map((feature, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={2} className="mb-4">
            <div className="feature-item d-flex flex-column align-items-center mt-4">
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
