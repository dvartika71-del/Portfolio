import certificate1 from "../assets/Image/image17.png";
import certificate2 from "../assets/Image/image18.png";
import certificate3 from "../assets/Image/image19.png";
import certificate4 from "../assets/Image/image20http://localhost:5173/.png";

function Certificates() {
  return (
    <>
      <section className="container py-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">My Certificates</h1>
          <p className="text-muted">
            Here are some of my professional certifications.
          </p>
        </div>

        <div className="row g-4">

          {/* Certificate 1 */}
          <div className="col-lg-6 col-md-6">
            <div className="card shadow h-100">
              <img
                src={certificate1}
                className="card-img-top"
                alt="IBM Certificate"
              />
              <div className="card-body">
                <h5 className="card-title">IBM Deployment Professional</h5>
                <p className="card-text text-muted">
                  IBM Certified Deployment Professional – Maximo Asset Management.
                </p>
              </div>
            </div>
          </div>

          {/* Certificate 2 */}
          <div className="col-lg-6 col-md-6">
            <div className="card shadow h-100">
              <img
                src={certificate2}
                className="card-img-top"
                alt="Coursera Certificate"
              />
              <div className="card-body">
                <h5 className="card-title">Cyber Threat Intelligence</h5>
                <p className="card-text text-muted">
                  IBM & Coursera Professional Certificate.
                </p>
              </div>
            </div>
          </div>

          {/* Certificate 3 */}
          <div className="col-lg-6 col-md-6">
            <div className="card shadow h-100">
              <img
                src={certificate3}
                className="card-img-top"
                alt="IBM Cloud Computing"
              />
              <div className="card-body">
                <h5 className="card-title">IBM Cloud Computing</h5>
                <p className="card-text text-muted">
                  IBM Skills Academy Cloud Computing Practitioner.
                </p>
              </div>
            </div>
          </div>

          {/* Certificate 4 */}
          <div className="col-lg-6 col-md-6">
            <div className="card shadow h-100">
              <img
                src={certificate4}
                className="card-img-top"
                alt="IBM Advanced Certified"
              />
              <div className="card-body">
                <h5 className="card-title">IBM Advanced Certification</h5>
                <p className="card-text text-muted">
                  IBM Advanced Certified Professional.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Certificates;