import React from "react";
import { Row, Col, Card } from "react-bootstrap"; 
import K2 from "../assets/IMG-20250902-WA0039.jpg"
import K6 from "../assets/IMG-20250902-WA0032.jpg"
import K7 from "../assets/IMG-20250902-WA0033.jpg"
import K8 from "../assets/IMG-20250902-WA0034.jpg"
import K9 from "../assets/IMG-20250902-WA0035.jpg"
import K10 from "../assets/IMG-20250902-WA0037.jpg"
import K11 from "../assets/IMG-20250902-WA0038.jpg"

import "./style.css";
export default function Knotted() {
  const collection = [
    {
      image:K2,
      hoverImage:K2,
    },
     
     {
      image:K6,
      hoverImage:K6,
    },
     {
      image:K7,
      hoverImage:K7,
    },
     {
      image:K8,
      hoverImage:K8,
    },
     {
      image:K9,
      hoverImage:K9,
    },
     {
      image:K10,
      hoverImage:K10,
    },
    {
      image:K11,
      hoverImage:K11,
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/15_3a8ee8b2-76f9-4081-afdc-d6a3868d897f_400x.jpg?v=1675407178",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/15_3a8ee8b2-76f9-4081-afdc-d6a3868d897f_400x.jpg?v=1675407178",
      title: "Adi Shakti",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/4_3322f886-0db8-4428-b326-37a063f448eb_400x.jpg?v=1719212514",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/4-4_ee5e8d2a-e84f-408c-ab9b-e57598db70ca_400x.jpg?v=1719212530",
      title: "Vishnu Vishwaswaroop",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/6_0a18dc34-125a-48bf-b7dc-f69596bc9a1b_400x.jpg?v=1719212016",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/6-6_f853e503-ba6a-4fb7-bdef-b15d8ee09b48_400x.jpg?v=1719212029",
      title: "Vishnu Vishwaswaroop",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/2_43ac996e-a1ad-44b1-97a6-74bfd5db683c_400x.jpg?v=1719212738",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/2-2_a72a2e35-7f3a-4f60-99f7-51e7734ff3f7_400x.jpg?v=1719212752",
      title: "Meera Bai",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/HT-912jpg_400x.jpg?v=1731394414",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/HT_-_912_jpg_1_400x.jpg?v=1731394426",
      title: "Goddess Durga with Family",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/HT-913jpg_400x.jpg?v=1731394651",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/HT_-_913_jpg_1_400x.jpg?v=1731394662",
      title: "Shrinathji",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/HT-914jpg_400x.jpg?v=1731395089",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/HT_-_914_jpg_1_400x.jpg?v=1731395101",
      title: "BRIJ",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/HT-915jpg_400x.jpg?v=1731393278",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/HT_-_915_jpg_1_400x.jpg?v=1731393292",
      title: "BALAJI",
    },

    {
      image:
        "https://carpetcouture.com/cdn/shop/products/1_2_7fc09feb-c307-42d3-8d76-5c57919ea589_400x.jpg?v=1681904189",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/16_1_400x.jpg?v=1681904218",
      title: "MAMLUK",
    },
   
  ];

  return (
    <div className="container-fluid">
      <div className="row justify-content-center p-5">
        <div className="border backgroundImag">
          <h1 className="text-center mt-4 mb-4 p-4 sofia-font">Knotted</h1>
        </div>
      </div>
      {/* Content section */}
      <div className="row mt-4">
        <div className="col-sm-1"></div>
        <div className="col-sm-10">
          <Row className="justify-content-center sofia-font">
            {collection.map((project, idx) => (
              <Col key={idx} xs={12} sm={6} md={4} lg={3} className="mb-4">
                <Card className="border-0 shadow-sm h-100">
                  <div className="image-wrapper position-relative">
                    <img
                      src={project.image}
                      alt={`default-${idx}`}
                      className="main-image img-fluid"
                    />
                    <img
                      src={project.hoverImage}
                      alt={`hover-${idx}`}
                      className="hover-image img-fluid"
                    />
                  </div>
                  <Card.Body>
                    <Card.Text className="text-center fw-medium">
                      {project.title}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
        <div className="col-sm-1"></div>
      </div>
    </div>
  );
}
