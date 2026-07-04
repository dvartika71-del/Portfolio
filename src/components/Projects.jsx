import img1 from "../assets/Image/image1.png";
import img2 from "../assets/Image/image3.png";
import img3 from "../assets/Image/image4.png";

function Projects() {
  return (
    <>
      <section className="container py-5">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">My Projects</h1>
          <p className="text-muted">
            Here are some of my recent projects.
          </p>
        </div>

        {/* Projects */}
        <div className="row g-4">

          {/* Project 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <img
                src={img1}
                className="card-img-top"
                alt="Project 1"
              />
              <div className="card-body">
                <h5 className="card-title">Portfolio Website</h5>
                <p className="card-text">
                  A responsive portfolio website built using React and Bootstrap.
                </p>
                <button className="btn btn-primary">
                  View Project
                </button>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <img
                src={img2}
                className="card-img-top"
                alt="Project 2"
              />
              <div className="card-body">
                <h5 className="card-title">Landing Page</h5>
                <p className="card-text">
                  A modern landing page created using HTML, CSS and Bootstrap.
                </p>
                <button className="btn btn-primary">
                  View Project
                </button>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <img
                src={img3}
                className="card-img-top"
                alt="Project 3"
              />
              <div className="card-body">
                <h5 className="card-title">E-Commerce Website</h5>
                <p className="card-text">
                  An e-commerce website with responsive design using React.
                </p>
                <button className="btn btn-primary">
                  View Project
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Projects;