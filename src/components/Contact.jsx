function Contact() {
  return (
    <>
      <section className="container py-5">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">Contact Me</h1>
          <p className="text-muted">
            Feel free to contact me for collaborations or any queries.
          </p>
        </div>

        <div className="row justify-content-center">

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card shadow p-4 border-0">

              <form>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Subject */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter subject"
                  />
                </div>

                {/* Message */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Message</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                {/* Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-primary px-5"
                  >
                    Send Message
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;