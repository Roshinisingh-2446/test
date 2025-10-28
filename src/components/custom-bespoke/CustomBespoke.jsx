import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
export default function CustomBespoke() {
  const bedRoom = [
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_527_863649a3-1c63-4263-856f-c8c989a05fcc.png?v=1668231854",
      title:
        "This layout is the bare minimum that you must put in your living room / formal seating. Please do not opt for a carpet that stops short 1-2 inches from your furniture. That error makes your space look smaller and cluttered.",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_527_863649a3-1c63-4263-856f-c8c989a05fcc.png?v=1668231854",
      title:
        "This layout can be opted for by people who want lesser area of their flooring covered by a carpet and yet want the carpet to reach the edges of their sofa / chairs",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_529_d4df0a48-8fd7-4447-9fec-1f2eedad91a5.png?v=1668231857",
      title:
        "This layout is deal for larger set ups. The grand size for the carpet makes your space looks larger and more luxurious",
    },
  ];
  const livingRoom = [
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_535_ed4224a4-e4f3-4d9e-b34a-fccc6a1f07e0.png?v=1668232078",
      title:
        "This type of layout is most suitable for rooms that have enough space on either side for the bed. The idea is that when you step off the bed your feet land on the carpet. This is the most aesthetically pleasing layout as well.",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_535_ed4224a4-e4f3-4d9e-b34a-fccc6a1f07e0.png?v=1668232078",
      title:
        "This layout is advised for rooms that are smaller.Also here the carpet is more of an accessorie rather than a utility",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_535_ed4224a4-e4f3-4d9e-b34a-fccc6a1f07e0.png?v=1668232078",
      title:
        "This option is our favourite as it gives an interesting twist of the layout of the room.",
    },
  ];
  const diningRoom = [
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_533_c28e04e5-aa5f-42fa-abbe-99c885337f77.png?v=1668232564",
      title:
        "Opt for this layout if you have less space around your dinning table. Make sure your carpet is wide enough so that when you pull out the chairs all 4 legs are still on the carpet.Ideal way to measure would be to add 2feet 6inches on either side of your dinning table width.",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_534_4acce553-4a35-4474-a74e-f43defa81020.png?v=1668232564",
      title:
        "This is a good layout when there is ample space in the dinning area. Make sure your carpet is wide enough so that when you pull out the chairs all 4 legs are still on the carpet.Ideal way to measure would be to add 2feet 6inches on either side of your dinning table width.",
    },
    {
      image:
        "https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_533_c28e04e5-aa5f-42fa-abbe-99c885337f77.png?v=1668232564",
      title:
        "Opt for this layout if you have less space around your dinning table. Make sure your carpet is wide enough so that when you pull out the chairs all 4 legs are still on the carpet.Ideal way to measure would be to add 2feet 6inches on either side of your dinning table width",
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
    <div className="container-fluid px-3 px-md-5 py-5 custom-bespoke sofia-font ">
      <h1 className="text-center text-danger mb-5 text-italic">
        "No one does custom,<span className="highlight"> like we do</span>"
      </h1>

      {/* STEP 1 - DESIGN SELECTION */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_520.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow rounded"
              />
            </div>

            <div className="col-md-6 text-md-start">
              <h3 className=" mb-3 text-center">STEP 1 - DESIGN SELECTION</h3>
              <p className="fs-5 text-center">
                Choose from our wide range of designs from our design bank or
                share any sketch, image, painting, inspiration or story and we
                will create it for you.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* STEP 2 - SIZE SELECTION */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 text-md-start">
              <h3 className="mb-3 text-center">STEP 2 - SIZE SELECTION</h3>
              <p className="fs-5 text-center">
                After selecting the design,the next and the most important step
                is selecting the size. We have a whole designated size guide
                which will help you choose the best size as per your space.
              </p>
            </div>
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_521.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow rounded"
              />
            </div>
          </div>
        </div>
      </div>

      {/* STEP 3 - COLOR & MATERIAL SELECTION */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_520.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow"
              />
            </div>

            <div className="col-md-6 text-md-start">
              <h3 className="mb-3 text-center">
                STEP 3 - COLOR & MATERIAL SELECTION
              </h3>
              <p className="fs-5 text-center">
                Depending on the color scheme of your space,our design experts
                help you choose the perfect color range for your carpet to match
                with your interiors from our various color pom boxes with the
                suitable material.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* STEP 4 - ARTWORK DEVELOPMENT & APPROVAL */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 text-md-start">
              <h3 className=" mb-3 text-center">
                STEP 4 - ARTWORK DEVELOPMENT & APPROVAL
              </h3>
              <p className="fs-5 text-center">
                Once we are done with selecting all the major things such as
                design,size,color and material,our artwork designers will create
                the technical drawings according to the exact scaling and colors
                and room renderings for approval.Then you can choose from the
                options and finalize the design that you like the most.
              </p>
            </div>
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_523.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow rounded"
              />
            </div>
          </div>
        </div>
      </div>
      {/* STEP 5 - PRODUCTION */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_524.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow rounded"
              />
            </div>

            <div className="col-md-6 text-md-start">
              <h3 className=" mb-3 text-center">STEP 5 - PRODUCTION</h3>
              <p className="text-center fs-5">
                After everything is approved , then we start this amazing
                process of producing the carpet of your design and choice.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* STEP 6 - QUALITY CHECK */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 text-md-start">
              <h3 className="text-center mb-3">STEP 6 - QUALITY CHECK</h3>
              <p className="text-center fs-5">
                After the production is done , our production experts briefly
                check the size, colors, yarn and all the other things so that
                you get the exact carpet that you had dreamt for.
              </p>
            </div>
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_525.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow rounded"
              />
            </div>
          </div>
        </div>
      </div>
      {/* STEP 7 - DELIVERY & INSTALLATION */}
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-lg-10">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Rectangle_526.png?v=1668230251"
                alt="Design Step"
                className="img-fluid shadow rounded"
              />
            </div>

            <div className="col-md-6 text-md-start">
              <h3 className="mb-3 text-center">
                STEP 7 - DELIVERY & INSTALLATION
              </h3>
              <p className=" text-center fs-5">
                Passing all the quality checks,the carpet lands to our showroom
                where the client approval is taken by sending the videos and
                photos.Once approved by the client,we ship it to it’s
                destination.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* "SIZE GUIDE BED ROOM" */}
      <div className="py-5 px-3 px-md-5">
        <h1 className="text-center text-danger mb-5 size-heading">
          "SIZE GUIDE<span className="highlight"> BED ROOM</span>"
        </h1>

        <Row className="justify-content-center g-4">
          {bedRoom.map((project, idx) => (
            <Col key={idx} xs={12} sm={10} md={6} lg={4}>
              <Card className="border-0 shadow-sm h-100 p-2">
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={`project-${idx}`}
                  style={{ objectFit: "cover", height: "300px" }}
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
      </div>

      {/* "LIVING ROOM" */}
      <div className="px-3 px-md-5">
        <h1 className="text-center text-danger mb-5 size-heading">
          "SIZE GUIDE<span className="highlight"> LIVING ROOM</span>"
        </h1>

        <Row className="justify-content-center g-4">
          {livingRoom.map((project, idx) => (
            <Col key={idx} xs={12} sm={10} md={6} lg={4}>
              <Card className="border-0 shadow-sm h-100 p-2">
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={`project-${idx}`}
                  style={{ objectFit: "cover", height: "300px" }}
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
      </div>
      {/* DINING ROOM */}

      <div className="px-3 px-md-5 mt-5">
        <h1 className="text-center text-danger mb-5 size-heading">
          "SIZE GUIDE<span className="highlight"> DINING ROOM </span>"
        </h1>

        <Row className="justify-content-center g-4">
          {diningRoom.map((project, idx) => (
            <Col key={idx} xs={12} sm={10} md={6} lg={4}>
              <Card className="border-0 shadow-sm h-100 p-2">
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={`project-${idx}`}
                  style={{ objectFit: "cover", height: "300px" }}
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
      </div>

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
