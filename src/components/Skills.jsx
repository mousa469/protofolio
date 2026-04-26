import "../skills.css";
import PersonalSkill from "./PersonalSkill";

function Skill() {
  return (
    <>
      <div className="skills py-5  mb-5">
        <div className="skills-container">
          <h1>skills</h1>
          <p className="mb-5">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Unde fuga
            aliquid ipsam provident sunt velit voluptas incidunt vel dolorem a
            quam assumenda voluptates aliquam cupiditate natus illo vero
            consectetur nihil, sequi quas, dignissimos deleniti veniam explicabo
            ducimus. Corporis voluptate magnam, eaque ex suscipit atque ullam
            vero sapiente tempora amet inventore.
          </p>

          <div className="skills-statistics d-flex ">
            <div className="w-50 ">
              <div className="skills-content h-100   d-flex flex-column justify-content-center  ">
                <p>Lorem, ipsum.</p>
                <div className="line mb-4"></div>
                <p>Lorem, ipsum.</p>
                <p>Lorem, ipsum.</p>
                <p>Lorem, ipsum.</p>
                <p>Lorem, ipsum.</p>
              </div>
            </div>

            <div className="skills-prec w-50 ">
              <PersonalSkill text="HTML" percent={50} />
              <PersonalSkill text="CSS" percent={70} />
              <PersonalSkill text="JS" percent={30} />
              <PersonalSkill text="React" percent={10} />
              <PersonalSkill text="JQurey" percent={80} />
              <PersonalSkill text="Bootstrap" percent={60} />
              <PersonalSkill text="Angular" percent={90} />
              <PersonalSkill text="Node.js" percent={20} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Skill;
