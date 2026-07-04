import img1 from "../assets/Image/image9.png";
import img2 from "../assets/Image/image10.png";
import img3 from "../assets/Image/image11.png";
import img4 from "../assets/Image/image12.png";

function Certificates() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Work Experience</h1>
        <p className="text-muted">
          My professional journey and experience.
        </p>
      </div>

      <div className="row g-4">

        <div className="col-lg-6 col-md-6">
          <div className="card shadow border-0">
            <img src={img1} className="img-fluid rounded" alt="Work 1" />
          </div>
        </div>

        <div className="col-lg-6 col-md-6">
          <div className="card shadow border-0">
            <img src={img2} className="img-fluid rounded" alt="Work 2" />
          </div>
        </div>

        <div className="col-lg-6 col-md-6">
          <div className="card shadow border-0">
            <img src={img3} className="img-fluid rounded" alt="Work 3" />
          </div>
        </div>

        <div className="col-lg-6 col-md-6">
          <div className="card shadow border-0">
            <img src={img4} className="img-fluid rounded" alt="Work 4" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Certificates;