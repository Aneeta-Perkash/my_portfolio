import React, { useState } from 'react';
import './About.css';
import theme_pattren from "../../assets/theme_pattern.svg";
import profile_img from "../../assets/about_profile.jpeg";

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattren} alt="" />
      </div>

      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="" />
        </div>

        <div className="about-right">
          <div className="about-para">
            <p>
              I enjoy turning ideas into functional and visually appealing digital
              experiences. Over the past year, I’ve worked on projects ranging from
              simple websites to full-stack applications, constantly improving my
              skills and exploring new tools. I am passionate about clean code,
              problem-solving, and learning emerging trends in frontend development
              to deliver high-quality solutions.
            </p>

            {/*  yahan conditional rendering karein */}
            {isExpanded && (
              <p>
                Beyond coding, I focus on creating seamless user experiences that
                balance performance with design. I believe every project should not
                only function well but also leave a lasting impression on its users.
                Collaboration, continuous learning, and adapting to new challenges
                keep me motivated to grow as a developer. My goal is to contribute to
                projects that make a real impact, while always staying curious and
                refining my craft in the ever-evolving tech world.
              </p>
            )}

            {/*  Read More / Read Less button */}
            <button
              className="readmore-btn"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          </div>

          <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: "50%" }} /></div>
            <div className="about-skill"><p>React JS</p><hr style={{ width: "70%" }} /></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{ width: "60%" }} /></div>
            <div className="about-skill"><p>Next JS</p><hr style={{ width: "50%" }} /></div>
          </div>
        </div>
      </div>

      <div className="about-achievements">
        <div className="about-achievement">
          <h1>2+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>40+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>15+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;

