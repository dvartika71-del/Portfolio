import myimg from "../assets/Image/image2.png";

function About() {
  return (
    <>
      <section className="container py-5" id="about">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">About Me</h1>
          <p className="text-muted">
            Get to know more about me and my journey as a web developer.
          </p>
        </div>

        <div className="row align-items-center">
          {/* Image */}
          <div className="col-lg-5 text-center mb-4 mb-lg-0">
            <img
              src={myimg}
              alt="Vartika Dwivedi"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* About Content */}
          <div className="col-lg-7">
            <h2 className="fw-bold mb-3">
              Passionate Full Stack Developer
            </h2>

            <p className="text-muted">
              Hello! I'm <strong>Vartika Dwivedi</strong>, a passionate Full
              Stack Developer with a strong interest in creating responsive,
              user-friendly, and modern web applications. I enjoy turning ideas
              into interactive websites using the latest web technologies.
            </p>

            <p className="text-muted">
              I have hands-on experience with <strong>HTML, CSS, JavaScript, and React</strong>.
              I am a quick learner who enjoys solving problems, learning new
              technologies, and building projects that enhance my development
              skills. My goal is to grow as a software developer and contribute
              to innovative and impactful projects.
            </p>

            {/* Personal Details */}
            <div className="row mt-4">
              <div className="col-md-6">
                <p><strong>Name:</strong> Vartika Dwivedi</p>
                <p><strong>Email:</strong> dwivedivartika61@gmail.com</p>
                <p><strong>Phone:</strong> +91 8881059705</p>
              </div>

              <div className="col-md-6">
                <p><strong>Role:</strong> Full Stack Developer</p>
                <p><strong>Location:</strong> Lucknow, Uttar Pradesh</p>
                <p><strong>Available For:</strong> Internship | Full-Time</p>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-4">
              <h5 className="fw-bold">Technologies</h5>

              <span className="badge bg-primary me-2 p-2">HTML</span>
              <span className="badge bg-success me-2 p-2">CSS</span>
              <span className="badge bg-warning text-dark me-2 p-2">
                JavaScript
              </span>
              <span className="badge bg-info text-dark me-2 p-2">
                React
              </span>
            </div>

            <button className="btn btn-primary mt-4">
              Contact Me
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;