function Projects() {
  return (
    <>
      <section className="container py-5" id="projects">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">My Projects</h1>
          <p className="text-muted">
            Here are some of the projects I have developed.
          </p>
        </div>

        <div className="row g-4">

          {/* Project 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow h-100">
              <div className="card-body">
                <h5 className="card-title">AI Job Pilot</h5>

                <p className="card-text">
                  An AI-powered job portal that helps users discover suitable
                  jobs, receive personalized recommendations, and manage their
                  career journey through a modern and user-friendly interface.
                </p>

                <p>
                  <strong>Tech Stack:</strong> React, JavaScript, Bootstrap,
                  HTML, CSS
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
              <div className="card-body">
                <h5 className="card-title">Bank Management System</h5>

                <p className="card-text">
                  A banking application that allows users to create accounts,
                  deposit and withdraw money, check balances, and manage
                  customer records efficiently.
                </p>

                <p>
                  <strong>Tech Stack:</strong> Java, MySQL, JDBC, HTML, CSS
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
              <div className="card-body">
                <h5 className="card-title">Personal Portfolio Website</h5>

                <p className="card-text">
                  A responsive portfolio website showcasing my skills,
                  projects, certifications, and contact information with a
                  clean and modern UI.
                </p>

                <p>
                  <strong>Tech Stack:</strong> React, Bootstrap, JavaScript,
                  HTML, CSS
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