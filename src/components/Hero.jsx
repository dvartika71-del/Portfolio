import myimg from "../assets/Image/image2.png"

function Hero() {
  return (
    <>
      <section className="container py-5">
        <div className="row align-items-center">
          
          {/* Left Side */}
          <div className="col-lg-6">
            <h5 className="text-primary fw-bold">HELLO, I'M</h5>

            <h1 className="display-2 fw-bold">
              Vartika Dwivedi
            </h1>

            <h2 className="text-secondary">
              Full Stack Web Developer
            </h2>

            <p className="lead mt-4">
              I design and develop modern, responsive and user-friendly web
              applications using the latest web technologies.
            </p>

            <button className="btn btn-primary btn-lg me-3">
              Hire Me
            </button>

            <button className="btn btn-outline-dark btn-lg">
              Download CV
            </button>
          </div>

          {/* Right Side */}
          <div className="col-lg-6 text-center">
            <img
              src={myimg}
              alt="Profile"
              className="img-fluid rounded-circle"
            />
          </div>

        </div>
      </section>
    </>
  );
}

export default Hero;