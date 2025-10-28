import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap"; // ✅ Import Bootstrap components
import "./WallInstallations.css";
import Slider from "../Slider";
export default function WallInstallations() {
  const collection = [
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/0W8A2364_400x.jpg?v=1743584735",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/0W8A2366_400x.jpg?v=1743584776",
      title: "Adi Shakti",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/0W8A2353_400x.jpg?v=1743413263",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/0W8A2354_400x.jpg?v=1743413537",
      title: "Vishnu Vishwaswaroop",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/0W8A3218_400x.jpg?v=1743585924",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/0W8A3219_400x.jpg?v=1743585962",
      title: "Vishnu Vishwaswaroop",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/0W8A3230_400x.jpg?v=1743587539",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/0W8A3231_400x.jpg?v=1743587584",
      title: "Meera Bai",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/011_400x.jpg?v=1744106532",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/Untitled-1_7e647dd9-670f-4166-b3cb-f32525b758e4_400x.jpg?v=1744106532",
      title: "Goddess Durga with Family",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/010_400x.jpg?v=1744106717",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/0W8A3250-1_400x.jpg?v=1744106717",
      title: "Shrinathji",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/1_25714a46-fee8-46f5-8849-5f565ba309d3_400x.jpg?v=1708080821",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/Untitled-5_20bdfe77-1341-4e1a-8232-21d3f7851a74_400x.jpg?v=1708080836",
      title: "BRIJ",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/files/4_3022a45b-d613-49fa-8901-af3f713c51b0_400x.jpg?v=1708080978",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/4-4_3871692c-9b29-4027-b0ef-3349dc2e6176_400x.jpg?v=1708080985",
      title: "BALAJI",
    },

    {
      image:
        "https://carpetcouture.com/cdn/shop/files/2_c69bbfa7-dd83-4e8f-8d38-070cb5989fd4_400x.jpg?v=1708081373",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/files/2-2_7cbdf7cd-46c0-4937-8a4b-1329c85927be_400x.jpg?v=1708081388",
      title: "MAMLUK",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/IMG_5614copy_400x.jpg?v=1665329402",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/9_22041bd2-310f-4d88-9353-7b48a552b111_400x.jpg?v=1665329402",
      title: "Lusso Object D'art Gold",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/2_4_400x.jpg?v=1665329150",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/6_2d3720c9-2c3c-4e71-8298-5a772105309b_400x.jpg?v=1665329151",
      title: "Lusso Object D'art Gold",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/2_3_400x.jpg?v=1667822635",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/5_4651721d-1cc0-4968-b2fb-f85a7bbce957_400x.jpg?v=1667822635",
      title: "Lusso Octet Red",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/IMG_1291_400x.jpg?v=1675671355",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/jon-tyson-RcIwRyhAEjI-unsplashcopy_400x.jpg?v=1675671354",
      title: "Lusso Banaras Ghats",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/IMG_1281_400x.jpg?v=1675670351",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/iStock-1303451828copy_400x.jpg?v=1675670351",
      title: "Lusso Watercraft",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/IMG_1285_400x.jpg?v=1675670505",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/iStock-1324089103copy_400x.jpg?v=1675670504",
      title: "Lusso Watercraft",
    },
    {
      image:
        "https://carpetcouture.com/cdn/shop/products/IMG_1300_400x.jpg?v=1675671458",
      hoverImage:
        "https://carpetcouture.com/cdn/shop/products/iStock-1403706270copy_400x.jpg?v=1675671458",
      title: "Lusso Watercraft",
    },
  ];

const sliderImages = [
  "https://houseofrugs.in/cdn/shop/files/IMG_4971.jpg?v=1731332220&width=2200",
  "https://houseofrugs.in/cdn/shop/files/IMG_4968.jpg?v=1731331834&width=2200",
  "https://houseofrugs.in/cdn/shop/files/IMG_4969.jpg?v=1731332123&width=1200"
];



  return (
    <div className="container-fluid">
      {/* Banner section */}
      {/* <div className="row">
        <div className="col-md-1"></div>
        <div className="col-md-10">
          <div className="backgroundImages d-flex align-items-center justify-content-center">
            <p className="text-light fs-1 text-center sofia-font mb-0">
              Wall Installations
            </p>
          </div>
        </div>
        <div className="col-md-1"></div>
      </div> */}

       <div className="row">
        {/* <div className="backgroundImage"></div> */}
        <Slider images={sliderImages} />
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
