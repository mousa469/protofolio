import "../index.css";
import "../AboutMe.css";

function AboutMe() {
  return (
    <div className="about d-flex mb-5">
      <div className=" w-25  ">
        <h1 className="text-capitalize about-text">about me </h1>
      </div>

      <div className="w-75 text-start about-text">
        <p className="mb-5">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam
          asperiores quas nesciunt neque animi quasi ea. Veniam aperiam, sint
          aspernatur sunt aut laboriosam! Deserunt, numquam omnis magni expedita
          soluta sequi repudiandae, blanditiis totam dolore id maxime ipsa,
          voluptatibus dignissimos recusandae. Ex tempore laborum ipsam
          inventore iure veniam consequatur, dignissimos quam! Lorem ipsum dolor
          sit amet consectetur adipisicing elit. Saepe, soluta id harum
          repellendus recusandae fuga dolorem eveniet corporis cum quasi sed
          iste quidem, iusto dolor voluptates inventore. In, laboriosam minus?
        </p>
        <button className="text-light border border-0 px-5 py-2 about-btn ">
          Lorem, ipsum.
        </button>
      </div>
    </div>
  );
}

export default AboutMe;
