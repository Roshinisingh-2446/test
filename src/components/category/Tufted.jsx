import React from "react";
import { Row, Col, Card } from "react-bootstrap"; // ✅ Import Bootstrap components
import "./style.css";
import T1 from "../assets/t2.jpg"
import T3 from "../assets/t3.jpg"
import T4 from "../assets/t4.jpg"
import T5 from "../assets/t5.jpg"
import T6 from "../assets/t6.jpg"
import T7 from "../assets/t7.jpg"
import T8 from "../assets/t8.jpg"
import T9 from "../assets/t9.jpg"
import T10 from "../assets/t10.jpg"
import T11 from "../assets/t11.jpg"
import T12 from "../assets/t12.jpg"
import T13 from "../assets/t13.jpg"
import T14 from "../assets/t14.jpg"
import T15 from "../assets/t15.jpg"
import T16 from "../assets/t16.jpg"
import T17 from "../assets/t17.jpg"
import T18 from "../assets/t18.jpg"
import T19 from "../assets/t19.jpg"
import T20 from "../assets/t20.jpg"
import T21 from "../assets/t21.jpg"
import T22 from "../assets/t22.jpg"
import T23 from "../assets/t23.jpg"
import T24 from "../assets/t24.jpg"
import T25 from "../assets/t25.jpg"
import T26 from "../assets/t26.jpg"
import T27 from "../assets/t27.jpg"
import T28 from "../assets/t28.jpg"
import T29 from "../assets/t29.jpg"
import T30 from "../assets/t30.jpg"
import T31 from "../assets/t31.jpg"
import T32 from "../assets/t32.jpg"
import T33 from "../assets/t33.jpg"
import T34 from "../assets/t34.jpg"
import T35 from "../assets/t35.jpg"
import T37 from "../assets/t37.jpg"
import T38 from "../assets/t38.jpg"
import T39 from "../assets/t39.jpg"
import T40 from "../assets/t40.jpg"
import T41 from "../assets/t41.jpg"
import T42 from "../assets/t42.jpg"
import T43 from "../assets/t43.jpg"
import T45 from "../assets/t45.jpg"
import T46 from "../assets/t46.jpg"
import T47 from "../assets/t47.jpg"
import T48 from "../assets/t48.jpg"
import T49 from "../assets/t49.jpg"
import T50 from "../assets/t50.jpg"


export default function Tufted() {
  // const collection = [
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/15_3a8ee8b2-76f9-4081-afdc-d6a3868d897f_400x.jpg?v=1675407178",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/15_3a8ee8b2-76f9-4081-afdc-d6a3868d897f_400x.jpg?v=1675407178",
  //     title: "Adi Shakti",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/4_3322f886-0db8-4428-b326-37a063f448eb_400x.jpg?v=1719212514",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/4-4_ee5e8d2a-e84f-408c-ab9b-e57598db70ca_400x.jpg?v=1719212530",
  //     title: "Vishnu Vishwaswaroop",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/6_0a18dc34-125a-48bf-b7dc-f69596bc9a1b_400x.jpg?v=1719212016",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/6-6_f853e503-ba6a-4fb7-bdef-b15d8ee09b48_400x.jpg?v=1719212029",
  //     title: "Vishnu Vishwaswaroop",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/2_43ac996e-a1ad-44b1-97a6-74bfd5db683c_400x.jpg?v=1719212738",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/2-2_a72a2e35-7f3a-4f60-99f7-51e7734ff3f7_400x.jpg?v=1719212752",
  //     title: "Meera Bai",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT-912jpg_400x.jpg?v=1731394414",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT_-_912_jpg_1_400x.jpg?v=1731394426",
  //     title: "Goddess Durga with Family",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT-913jpg_400x.jpg?v=1731394651",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT_-_913_jpg_1_400x.jpg?v=1731394662",
  //     title: "Shrinathji",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT-914jpg_400x.jpg?v=1731395089",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT_-_914_jpg_1_400x.jpg?v=1731395101",
  //     title: "BRIJ",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT-915jpg_400x.jpg?v=1731393278",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT_-_915_jpg_1_400x.jpg?v=1731393292",
  //     title: "BALAJI",
  //   },

  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/1_2_7fc09feb-c307-42d3-8d76-5c57919ea589_400x.jpg?v=1681904189",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/16_1_400x.jpg?v=1681904218",
  //     title: "MAMLUK",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/2_631f033a-54a0-45c9-9235-ff3b20421f02_277x.jpg?v=1680594298",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/12_1_277x.jpg?v=1680594304",
  //     title: "Lusso Object D'art Gold",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/IMG20221009131756_400x.jpg?v=1675330507",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/2_3b7f962b-cb67-4755-9a44-7ffb080d24c9_400x.jpg?v=1675330508",
  //     title: "Lusso Object D'art Gold",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/Untitled-2_979d43c2-8f42-499a-9319-6f61b51450e7_400x.jpg?v=1698905843",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/6_5ec1841e-2e0c-4b96-81b6-6bae1e133ddd_400x.jpg?v=1698905851",
  //     title: "Lusso Octet Red",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/Untitled-1_163f252a-2c93-4d69-b349-f7b35a6b1875_400x.jpg?v=1675399719",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/3_4b4714b0-1a7a-4c40-b358-6b547cf86737_400x.jpg?v=1675399721",
  //     title: "Lusso Banaras Ghats",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/2_bf75c250-d0cb-468a-aefd-5ab0c0e6d6b8_400x.jpg?v=1700033353",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/2-2_400x.jpg?v=1700033361",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/Untitled-3_6d83066b-3078-48cb-8c34-2b81dba4b560_400x.jpg?v=1698905729",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/7_ab8dae78-6e73-4b5e-9644-593e0a85e395_400x.jpg?v=1698905736",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/IMG_08731_400x.jpg?v=1675399355",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/Moodshot1_400x.jpg?v=1675399356",
  //     title: "Lusso Watercraft",
  //   },

  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/6_d9c407bf-350f-414d-8618-700bdb4b8cf3_400x.jpg?v=1711954640",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/6-6_d2c799b0-1045-4e29-a568-eca4692ef779_400x.jpg?v=1711954652",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/Untitled-2_1_c9f5e48f-5ad6-44b8-b3ff-970e13d13475_400x.jpg?v=1736330259",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/Untitled-1_400x.jpg?v=1736330270  ",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/R1_400x.jpg?v=1708938914",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/R11_400x.jpg?v=1708938923",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image: "https://carpetcouture.com/cdn/shop/files/b_400x.jpg?v=1689659939",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/b3_400x.jpg?v=1689659947",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/5_dd0ee7de-47f8-4868-9dbb-7ca1f5bfccef_400x.jpg?v=1680589330",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/15_5d78ac4a-8bf6-46bb-a6a7-27fe668a6b3c_400x.jpg?v=1680589339",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/DSCF2155copy_400x.jpg?v=1675336005",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/2_fd5b9e54-d2a6-474f-9e04-c0efbd83ec65_400x.jpg?v=1675336557",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/8_6e0b49eb-2805-4d1d-80f2-88494de0bfbb_400x.jpg?v=1687167620",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/88_400x.jpg?v=1687167629",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT-826_400x.jpg?v=1690022299",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT-826-1_400x.jpg?v=1690022306",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/products/IMG20221107123958copy_400x.jpg?v=1675336592",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/products/7_a3586df2-e1bc-4f47-8215-b86c064b23f3_400x.jpg?v=1675336592",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT508_400x.jpg?v=1739776653",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT-508_400x.jpg?v=1739776667",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/HT435_400x.jpg?v=1736158366",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/HT_435-1_400x.jpg?v=1736158379",
  //     title: "Lusso Watercraft",
  //   },
  //   {
  //     image:
  //       "https://carpetcouture.com/cdn/shop/files/10_7e3183ea-446b-4605-a5c5-a7cd2f6fb94d_400x.jpg?v=1711957288",
  //     hoverImage:
  //       "https://carpetcouture.com/cdn/shop/files/10-10_400x.jpg?v=1711957297",
  //     title: "Lusso Watercraft",
  //   },
  // ];

 const collection = [
    {
      image:T1,
      hoverImage:T1,
    },
     {
      image:T3,
      hoverImage:T3,
    },
     {
      image:T4,
      hoverImage:T4,
    },
     {
      image:T5,
      hoverImage:T5,
    },
     {
      image:T6,
      hoverImage:T6,
    },
     {
      image:T7,
      hoverImage:T7,
    },
     {
      image:T8,
      hoverImage:T8,
    },
     {
      image:T9,
      hoverImage:T9,
    },
     {
      image:T10,
      hoverImage:T10,
    },
     {
      image:T11,
      hoverImage:T11,
    },
     {
      image:T12,
      hoverImage:T12,
    },
     {
      image:T13,
      hoverImage:T13,
    },
     {
      image:T14,
      hoverImage:T14,
    },
     {
      image:T15,
      hoverImage:T15,
    },
     {
      image:T16,
      hoverImage:T16,
    },
     {
      image:T17,
      hoverImage:T17,
    },
     {
      image:T18,
      hoverImage:T18,
    },
     {
      image:T19,
      hoverImage:T20,
    },
     {
      image:T21,
      hoverImage:T21,
    },
     {
      image:T22,
      hoverImage:T22,
    },
     {
      image:T23,
      hoverImage:T23,
    },
     {
      image:T24,
      hoverImage:T24,
    },
    {
      image:T25,
      hoverImage:T25,
    },
     {
      image:T26,
      hoverImage:T26,
    },
     {
      image:T27,
      hoverImage:T27,
    },
     {
      image:T28,
      hoverImage:T28,
    },
     {
      image:T29,
      hoverImage:T29,
    },
     {
      image:T30,
      hoverImage:T30,
    },
     {
      image:T31,
      hoverImage:T31,
    },
     {
      image:T32,
      hoverImage:T32,
    },
     {
      image:T33,
      hoverImage:T33,
    },
     {
      image:T35,
      hoverImage:T35,
    },
     {
      image:T37,
      hoverImage:T37,
    },
     {
      image:T38,
      hoverImage:T38,
    },
     {
      image:T39,
      hoverImage:T39,
    },
     {
      image:T40,
      hoverImage:T40,
    },
     {
      image:T41,
      hoverImage:T41,
    },
     {
      image:T42,
      hoverImage:T42,
    },
     {
      image:T43,
      hoverImage:T43,
    },
     {
      image:T45,
      hoverImage:T45,
    },
     {
      image:T46,
      hoverImage:T46,
    },
     {
      image:T47,
      hoverImage:T47,
    },
     {
      image:T48,
      hoverImage:T48,
    },
     {
      image:T49,
      hoverImage:T49,
    },
     {
      image:T50,
      hoverImage:T50,
    },
  ];
  
  return (
    <div className="container-fluid">
      <div className="row justify-content-center p-5">
        <div className="border backgroundImag">
          <h1 className="text-center mt-4 mb-4 p-4 sofia-font">Tufted</h1>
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
