import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeState, setactiveState] = useState("");
  // console.log(prductsOpen);

  return (
    <div className="body">
      <div className={menuOpen ? "screenMain" : "main"}>
        <div className={menuOpen ? "logoInvert" : "logo"}>
          <img src="/src/assets/images/Logoooo.svg" alt="" width="120px" />
        </div>

        <div className="navLinks">
          <ul>
            <li id="products-link">
              <a href="">Products</a>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
              <div className="products-details" id="products-dropdown">
                <div className="products-main-dropdown">
                  <p id="font-weight">Products</p>
                  <div className="products-nested">
                    <div className="products-nested-one">
                      <h3>vStellar Studio</h3>
                      <p>
                        Create, run and track tests all in one easy desktop app.
                      </p>
                      <button>Explore Studio</button>
                      <div className="products-nested-one-bot"></div>
                    </div>
                    <div className="products-nested-two">
                      <h3>vStellar Framework</h3>
                      <p>
                        Create, run and track tests all in one easy desktop app.
                      </p>
                      <button>Explore Studio</button>
                      <div className="products-nested-one-bot"></div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li id="solutions-link">
              <a href="">Solutions</a>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
              <div className="solutions-details">
                <div className="solution-container">
                  <div className="solution-left">
                    <h2>Solutions for</h2>
                    <div className="solution-icons-links">
                      <div className="solution-icons-details-left">
                        <div className="solution-icons-details">
                          <img
                            src="/src/assets/images/icon-11.svg"
                            alt=""
                            id="solution-img-A"
                          />
                          <div className="icons-detail-solution">
                            <h3>UI Testing</h3>
                            <p>
                              Simplify test creatiion with minimal coding skill
                              required
                            </p>
                          </div>
                        </div>
                        <div className="solution-icons-details">
                          <img
                            src="/src/assets/images/icon-12.svg"
                            alt=""
                            id="solution-img-A"
                          />
                          <div className="icons-detail-solution">
                            <h3>Mobile Testing</h3>
                            <p>
                              Simplify test creatiion with minimal coding skill
                              required
                            </p>
                          </div>
                        </div>
                        <div className="solution-icons-details">
                          <img
                            src="/src/assets/images/icon-4.png"
                            alt=""
                            id="solution-img-A"
                          />
                          <div className="icons-detail-solution">
                            <h3>Accessibility Testing</h3>
                            <p>
                              Simplify test creatiion with minimal coding skill
                              required
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="solution-icons-details-right">
                        <div className="solution-icons-details">
                          <img
                            src="/src/assets/images/icon-8.svg"
                            alt=""
                            id="solution-img-A"
                          />
                          <div className="icons-detail-solution">
                            <h3>API Testing</h3>
                            <p>
                              Simplify test creatiion with minimal coding skill
                              required
                            </p>
                          </div>
                        </div>
                        <div className="solution-icons-details">
                          <img
                            src="/src/assets/images/icon-6.svg"
                            alt=""
                            id="solution-img-A"
                          />
                          <div className="icons-detail-solution">
                            <h3>Performance Testing</h3>
                            <p>
                              Simplify test creatiion with minimal coding skill
                              required
                            </p>
                          </div>
                        </div>
                        <div className="solution-icons-details">
                          <img
                            src="/src/assets/images/icon-16.svg"
                            alt=""
                            id="solution-img-A"
                          />
                          <div className="icons-detail-solution">
                            <h3>Reporting</h3>
                            <p>
                              Simplify test creatiion with minimal coding skill
                              required
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="solution-right">
                    <h2>Hire QA Experts</h2>
                    <p>
                      Create, run and track tests all in one easy desktop app.
                    </p>
                    <button>Assemble you QA team</button>
                    <div className="solution-right-img">
                      <img
                        src="/src/assets/images/image 96.png"
                        alt=""
                        id="solution-right-image"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li id="features-link">
              <a href="">Features</a>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
              <div className="features-details">
                <div className="features-details-nested">
                  <div className="features-details-nested-left">
                    <h2>FEATURES</h2>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>CI/CD Pipelines</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Parallel Testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Low-Code Testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>AI Accelerated Testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Cross Browser testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Integrations</p>
                    </div>
                  </div>
                  <div className="features-details-nested-right">
                    <h2>FEATURES</h2>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>CI/CD Pipelines</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Parallel Testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Low-Code Testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>AI Accelerated Testing</p>
                    </div>
                    <div className="feature-icon-links">
                      <div className="feature-img-link-bg">
                        <img
                          src="/src/assets/images/icon-5.svg"
                          alt=""
                          id="feature-img-link"
                        />
                      </div>
                      <p>Cross Browser testing</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li id="resources-link">
              <a href="">Resources</a>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
              <div className="resources-details">
                <div className="resources-details-nested">
                  <div className="resources-details-left">
                    <div className="resources-details-left-left">
                      <h2>FEATURES</h2>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                    </div>
                    <div className="resources-details-left-right">
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                      <div className="feature-icon-links">
                        <div className="feature-img-link-bg">
                          <img
                            src="/src/assets/images/icon-5.svg"
                            alt=""
                            id="feature-img-link"
                          />
                        </div>
                        <p>CI/CD Pipelines</p>
                      </div>
                    </div>
                  </div>
                  <div className="resources-details-right"></div>
                </div>
              </div>
            </li>
            <li>
              <a href="">Pricing</a>
            </li>
            <li>
              <a href="">Dashboard</a>
            </li>
          </ul>
        </div>
        <div className="registration">
          <button type="" id="booking">
            Book a Demo
          </button>
          <button type="" id="started">
            Get Started - it's free
          </button>
          <div
            className={menuOpen ? "close" : "hamburger"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
            {/* ☰ */}
          </div>
        </div>
      </div>
      <div className="products-details"></div>
      <div className={menuOpen ? "openLinksInvert" : "openLinks"}>
        {activeState === "" && (
          <div className="main-links-screen">
            <div
              className="openNavLink"
              onClick={() => setactiveState("products")}
            >
              <p>PRODUCTS</p>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
            </div>
            <div
              className="openNavLink"
              onClick={() => setactiveState("solutions")}
            >
              <p>SOLUTIONS</p>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
            </div>
            <div
              className="openNavLink"
              onClick={() => setactiveState("features")}
            >
              <p>FEATURES</p>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
            </div>
            <div
              className="openNavLink"
              onClick={() => setactiveState("resources")}
            >
              <p>RESOURCES</p>
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
            </div>
            <div className="openNavLink">
              <p>PRICING</p>
            </div>
            <div className="openNavLink">
              <p>DASHBOARD</p>
            </div>
          </div>
        )}
        {activeState === "products" && (
          <div className="nested-solutions">
            <div
              className="nested-solutions-links"
              onClick={() => setactiveState("")}
            >
              <p>Back Products</p>
            </div>
          </div>
        )}
        {activeState === "solutions" && (
          <div className="nested-solutions">
            <div
              className="nested-solutions-links"
              onClick={() => setactiveState("")}
            >
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
              <p>SOLUTIONS</p>
            </div>
            <div className="nested-solutions-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-10.svg" alt="" />
              </div>
              <div className="nested-solution-details">
                <h3>UI TESTING</h3>
              <p>Simplify test creation with minimal coding skills required.</p>
              </div>
            </div>
            <div className="nested-solutions-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-11.svg" alt="" />
              </div>
              <div className="nested-solution-details">
                <h3>API TESTING</h3>
              <p>Simplify test creation with minimal coding skills required.</p>
              </div>
            </div>
            <div className="nested-solutions-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-12.svg" alt="" />
              </div>
              <div className="nested-solution-details">
                <h3>MOBILE TESTING</h3>
              <p>Simplify test creation with minimal coding skills required.</p>
              </div>
            </div>
            <div className="nested-solutions-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-2.svg" alt="" />
              </div>
              <div className="nested-solution-details">
                <h3>REPORTING</h3>
              <p>Simplify test creation with minimal coding skills required.</p>
              </div>
            </div>
            <div className="nested-solutions-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-4.png" alt="" />
              </div>
              <div className="nested-solution-details">
                <h3>ACCESSIBILITY TESTING</h3>
              <p>Simplify test creation with minimal coding skills required.</p>
              </div>
            </div>
            <div className="nested-solutions-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-9.png" alt="" />
              </div>
              <div className="nested-solution-details">
                <h3>PERFORMANCE TESTING</h3>
              <p>Simplify test creation with minimal coding skills required.</p>
              </div>
            </div>
          </div>
        )}
        {activeState === "features" && (
          <div className="nested-features">
            <div
              className="nested-features-links"
              onClick={() => setactiveState("")}
            >
              <img
                src="/src/assets/images/icons8-expand-arrow-24.png"
                alt=""
                width="10px"
              />
              <p>FEATURES</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-1.png" alt="" />
              </div>
              <p>ACCESSIBILITY TESTING</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-10.svg" alt="" />
              </div>
              <p>PERFORMANCE TESTING</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-11.svg" alt="" />
              </div>
              <p>PARALLEL TESTING</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-12.svg" alt="" />
              </div>
              <p>LOW-CODE AUTOMATION</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-16.svg" alt="" />
              </div>
              <p>CI/CD INTEGRATION</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-2.svg" alt="" />
              </div>
              <p>CROSS-BROWSER TESTING</p>
            </div>
            <div className="nested-features-links">
              <p>INDUSTRIES</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-5.svg" alt="" />
              </div>
              <p>ENERGY</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-4.png" alt="" />
              </div>
              <p>TELECOM</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-12.svg" alt="" />
              </div>
              <p>ECOMMERCE</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-10.svg" alt="" />
              </div>
              <p>HEALTHCARE</p>
            </div>
            <div className="nested-features-nested-links">
              <div className="bg-features-nested">
                <img src="/src/assets/images/icon-2.svg" alt="" />
              </div>
              <p>BANKING</p>
            </div>
          </div>
        )}
        {activeState === "resources" && (
          <div className="nested-solutions">
            <div
              className="nested-solutions-links"
              onClick={() => setactiveState("")}
            >
              <p>Back resources</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
