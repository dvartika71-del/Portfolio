function Contact() {
  return (
    <>
      <section
        className="container py-5"
        id="contact"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">Contact Me</h1>
          <p className="text-muted fs-5">
            Have a project in mind or want to connect? I'd love to hear from you.
          </p>
        </div>

        <div className="row g-5">

          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="card shadow border-0 h-100 p-4 rounded-4">

              <h3 className="fw-bold mb-4">Get In Touch</h3>

              <div className="mb-4">
                <h5>
                  <i className="bi bi-envelope-fill text-primary me-2"></i>
                  Email
                </h5>
                <p className="text-muted mb-0">
                  dwivedivartika61@gmail.com
                </p>
              </div>

              <div className="mb-4">
                <h5>
                  <i className="bi bi-telephone-fill text-primary me-2"></i>
                  Phone
                </h5>
                <p className="text-muted mb-0">
                  +91 8881059705
                </p>
              </div>

              <div className="mb-4">
                <h5>
                  <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                  Location
                </h5>
                <p className="text-muted mb-0">
                  Lucknow, Uttar Pradesh, India
                </p>
              </div>

              <div>
                <h5>
                  <i className="bi bi-briefcase-fill text-primary me-2"></i>
                  Available For
                </h5>
                <p className="text-muted mb-0">
                  Full-Time | Internship | Freelance
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card shadow border-0 p-4 rounded-4">

              <form>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter subject"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold">Message</label>
                  <textarea
                    rows="5"
                    className="form-control"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary px-5 py-2 rounded-pill"
                >
                  Send Message
                </button>

              </form>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;