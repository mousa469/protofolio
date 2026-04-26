// import personal1 from "./assets/personal-1.jpg";
import "../HeroStyle.css";
import "../index.css";

function HeroSection() {
  return (
    <div className="hero bg-black text-start mb-5 ">
      <div className="hero-container  hr-space h-100 d-flex flex-column justify-content-center">
        <h1 className="text-capitalize text-light mb-3">mohamed mousa </h1>
        <p className="text-capitalize text-light mb-5 fs-4 fw-light">
          web developer & designer
        </p>
        <button className="align-self-start bg-transparent text-light px-5 py-3 rounded-1 border border-white ">
          contact me
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
