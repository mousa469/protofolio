import "../portofolio.css";
import PortofolioCard from "./PortofolioCard";

function Portofolio() {
  return (
    <>
      <div className="portofolio mb-5">
        <div className="protofolio-container mb-4">
          <h1 className="text-capitalize text-start portofolio-title">
            portofolio
          </h1>
        </div>

        <div className="portofolio-cards-container d-flex row-gap-3  column-gap-3 flex-wrap justify-content-center">
          <PortofolioCard />
          <PortofolioCard />
          <PortofolioCard />
          <PortofolioCard />
          <PortofolioCard />
          <PortofolioCard />
        </div>
      </div>
    </>
  );
}

export default Portofolio;
