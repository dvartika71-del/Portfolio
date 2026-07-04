import img1 from "../assets/Image/image6.png";
import img2 from "../assets/Image/image7.png";
import img3 from "../assets/Image/image8.png";

function Skill() {
  return (
    <>
      <section className="container py-5">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">My Skills</h1>
          <p className="text-muted">
            Here are the technologies and tools I work with.
          </p>
        </div>

        <div className="row g-4">

          {/* Skill Card 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <img src={img1} className="card-img-top" alt="HTML" />

              <div className="card-body">
                <h5 className="card-title">HTML</h5>
                <p className="card-text">
                  Strong understanding of HTML5, semantic tags, forms, tables,
                  multimedia, and responsive web page structure.
                </p>
              </div>
            </div>
          </div>

          {/* Skill Card 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <img src={img2} className="card-img-top" alt="CSS" />

              <div className="card-body">
                <h5 className="card-title">CSS</h5>
                <p className="card-text">
                  Skilled in CSS3, Flexbox, Grid, animations, transitions,
                  Bootstrap, and responsive web design.
                </p>
              </div>
            </div>
          </div>

          {/* Skill Card 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <img src={img3} className="card-img-top" alt="JavaScript" />

              <div className="card-body">
                <h5 className="card-title">JavaScript</h5>
                <p className="card-text">
                  Good knowledge of JavaScript including ES6, DOM manipulation,
                  events, functions, arrays, objects, and API integration.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Skill;