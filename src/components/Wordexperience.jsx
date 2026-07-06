function Workexperience() {
  return (
    <>
      <section className="container py-5" id="experience">
        <div className="text-center mb-5">
          <h1 className="fw-bold">Work Experience</h1>
          <p className="text-muted">
            My internship and professional experience.
          </p>
        </div>

        <div className="row g-4">

          {/* Experience 1 */}
          <div className="col-lg-6">
            <div className="card shadow h-100">
              <div className="card-body">
                <h4 className="fw-bold">
                  Full Stack Development Intern
                </h4>

                <h6 className="text-primary">
                  Summer Internship
                </h6>

                <p className="text-muted">
                  During my internship, I worked on developing responsive web
                  applications using HTML, CSS, JavaScript, and React. I built
                  reusable components, created modern user interfaces, and
                  gained practical experience in frontend development.
                </p>

                <p><strong>Duration:</strong> Summer 2026</p>

                <p>
                  <strong>Technologies:</strong> HTML, CSS, JavaScript, React
                </p>
              </div>
            </div>
          </div>

          {/* Experience 2 */}
          <div className="col-lg-6">
            <div className="card shadow h-100">
              <div className="card-body">
                <h4 className="fw-bold">
                  Academic Projects
                </h4>

                <h6 className="text-primary">
                  Personal & College Projects
                </h6>

                <p className="text-muted">
                  Developed projects such as AI Job Pilot, Bank Management
                  System, and a Personal Portfolio Website. These projects
                  helped strengthen my skills in responsive web development,
                  component-based design, and JavaScript programming.
                </p>

                <p><strong>Projects:</strong> AI Job Pilot, Bank Management System, Portfolio</p>

                <p>
                  <strong>Technologies:</strong> HTML, CSS, JavaScript, React
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Workexperience;