import myimg from "../assets/Image/image2.png";

function Hero() {
  return (
    <>
      <section
        className="container-fluid py-5"
        id="home"
        style={{ background: "#f8f9fa" }}
      >
        <div className="container">
          <div className="row align-items-center">

            {/* Left Section */}
            <div className="col-lg-6 text-center text-lg-start">

              <h5 className="text-primary fw-bold mb-3">
                👋 Hello, I'm
              </h5>

              <h1 className="display-3 fw-bold">
                Vartika <span className="text-primary">Dwivedi</span>
              </h1>

              <h3 className="text-secondary mb-4">
                Full Stack Web Developer
              </h3>

              <p className="lead text-muted">
                Passionate about creating responsive, modern, and user-friendly
                websites using <strong>HTML, CSS, JavaScript,</strong> and
                <strong> React</strong>. I love transforming ideas into
                interactive digital experiences.
              </p>

              <div className="mt-4">
                <button className="btn btn-primary btn-lg px-4 me-3 rounded-pill shadow">
                  Hire Me
                </button>

                <button className="btn btn-outline-primary btn-lg px-4 rounded-pill">
                  Download CV
                </button>
              </div>

            </div>

            {/* Right Section */}
            <div className="col-lg-6 text-center mt-5 mt-lg-0">

              <img
                src={myimg}
                alt="Vartika Dwivedi"
                className="rounded-circle shadow-lg img-fluid"
                style={{
                  width: "320px",
                  height: "320px",
                  objectFit: "cover",
                  border: "8px solid white"
                }}
              />

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;