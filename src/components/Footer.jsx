import "../Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <>
      <footer className="text-light bg-black pt-5">
        <div className="footer-container d-flex justify-content-between">
          <div className="">
            <h3 className="text-capitalize fw-light text-start mb-4">
              get in touch
            </h3>
            <div className="d-flex  gap-2 align-items-center mb-2  ">
              <FontAwesomeIcon icon={faGithub} />
              <p className="m-0">mousa469</p>
            </div>
            <div className="d-flex  gap-2 align-items-center  ">
              <FontAwesomeIcon icon={faGithub} />
              <p className="m-0">mousa469</p>
            </div>
          </div>
          <div>
            <div className="mb-5">
              <FontAwesomeIcon icon={faLinkedin} className=" fs-5" />
              <FontAwesomeIcon icon={faFacebook} className="mx-3 fs-5" />
              <FontAwesomeIcon icon={faTwitter} className=" fs-5" />
            </div>

            <p>Code licensed MIT, docs CC BY 3.0.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
