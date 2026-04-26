import "../PersonalSkill.css";

function PersonalSkill({ text, percent }) {
  return (
    <>
      <div className="skill-container text-light d-flex mb-2">
        <div className="skill-text w-25 d-flex justify-content-center align-items-center  ">
          <p className="mb-0">{text}</p>
        </div>

        <div className="percentage-container w-75 bg-white">
          <div
            className="precent text-black"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
      </div>
    </>
  );
}

export default PersonalSkill;
