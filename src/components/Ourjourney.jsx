import React from "react";
import { Container, Table } from "react-bootstrap";

const Ourjourney = () => {
  return (
    <div className="section__color-wrapper section__color-wrapper--boxed py-5 sofia-font">
      <h1 className="text-center">OUR JOURNEY</h1>
      <Container fluid className="text-center mt-5">
        <div className="journey-wrapper table-responsive">
          <Table className="journey table-borderless respansu m-0">
            <tbody>
              {/* Row 1 */}
              <tr className="journey1">
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16.png?v=1662654250"
                    alt="2009"
                  />
                </td>
                <td>
                  <p>
                    Custom projects with ID & Architects
                    <br />
                    <br />
                    <br />
                    <img
                      src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Group_86.png?v=1662806874"
                      className="arrow-up"
                      alt="arrow"
                    />
                  </p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16_1.png?v=1662654250"
                    alt="2012"
                  />
                </td>
                <td>
                  <p>
                    Started customizing Handknotted carpets
                    <br />
                    <br />
                    <br />
                    <img
                      src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Group_86.png?v=1662806874"
                      className="arrow-up"
                      alt="arrow"
                    />
                  </p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16_2.png?v=1662654250"
                    alt="2017"
                  />
                </td>
                <td>
                  <p>
                    Launch of our Kolkata store
                    <br />
                    <br />
                    <br />
                    <img
                      src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Group_86.png?v=1662806874"
                      className="arrow-up"
                      alt="arrow"
                    />
                  </p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16_3.png?v=1662654249"
                    alt="2022"
                  />
                </td>
                <td>
                  <p>
                    Customizing large-scale wall installations using Handknotted
                    technique
                    <br />
                    <br />
                    <img
                      src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Group_86.png?v=1662806874"
                      className="arrow-up"
                      alt="arrow"
                    />
                  </p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/ht11.png?v=1746700189"
                    alt="2024"
                  />
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="journey2 table-dark text-white">
                <td>2009</td>
                <td>2010</td>
                <td>2012</td>
                <td>2014</td>
                <td>2017</td>
                <td>2020</td>
                <td>2022</td>
                <td>2023</td>
                <td>2024</td>
              </tr>

              {/* Row 3 */}
              <tr className="journey3">
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Point.png?v=1662806874"
                    className="arrow-down"
                    alt="arrow"
                  />
                  <br />
                  <br />
                  <p>Inauguration of our retail store</p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16_4.png?v=1662658558"
                    alt="2010"
                  />
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Point.png?v=1662806874"
                    className="arrow-down"
                    alt="arrow"
                  />
                  <br />
                  <br />
                  <p>Custom hospitality wall to wall project in HT</p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16_5.png?v=1662658558"
                    alt="2014"
                  />
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Point.png?v=1662806874"
                    className="arrow-down"
                    alt="arrow"
                  />
                  <br />
                  <br />
                  <p>Custom corporate wall to wall project in HK</p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Ellipse_16_6.png?v=1662658557"
                    alt="2020"
                  />
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Point.png?v=1662806874"
                    className="arrow-down"
                    alt="arrow"
                  />
                  <br />
                  <br />
                  <p>Design and launch of our wall art range</p>
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/2023_5.png?v=1746701089"
                    alt="2023"
                  />
                </td>
                <td>
                  <img
                    src="https://cdn.shopify.com/s/files/1/0641/5335/4460/files/Point.png?v=1662806874"
                    className="arrow-down"
                    alt="arrow"
                  />
                  <br />
                  <br />
                  <p>
                    Manufactured and delivered carpets for our 110th Hotel
                    project
                  </p>
                </td>
              </tr>
            </tbody>
          </Table>
        </div>
      </Container>
    </div>
  );
};

export default Ourjourney;
