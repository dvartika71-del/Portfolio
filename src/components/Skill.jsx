function Skill() {
  return (
    <>
      <section className="container py-5" id="skills">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">My Skills</h1>
          <p className="text-muted">
            Here are the technologies and tools I work with.
          </p>
        </div>

        <div className="card shadow p-4">
          {/* HTML */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <h5>HTML</h5>
              <span>95%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-primary"
                style={{ width: "95%" }}
              ></div>
            </div>
          </div>

          {/* CSS */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <h5>CSS</h5>
              <span>90%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-success"
                style={{ width: "90%" }}
              ></div>
            </div>
          </div>

          {/* React */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <h5>React</h5>
              <span>50%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-info"
                style={{ width: "50%" }}
              ></div>
            </div>
          </div>

          {/* Git */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <h5>Git</h5>
              <span>75%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-warning"
                style={{ width: "75%" }}
              ></div>
            </div>
          </div>

          {/* GitHub */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <h5>GitHub</h5>
              <span>80%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-dark"
                style={{ width: "80%" }}
              ></div>
            </div>
          </div>

          {/* Responsive Design */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <h5>Responsive Design</h5>
              <span>90%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-secondary"
                style={{ width: "90%" }}
              ></div>
            </div>
          </div>

          {/* Python */}
          <div className="mb-2">
            <div className="d-flex justify-content-between">
              <h5>Python</h5>
              <span>70%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-danger"
                style={{ width: "70%" }}
              ></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Skill;