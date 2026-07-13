import React from "react";
import "./Resume.css";

const Resume = () => {
  return (
    <div className="resume">

      <header className="header">
        <h1>Lakshmi Tejeswini Kolluri</h1>

        <p>
          Seattle, WA, USA |
          (+1) 425-625-9205 |
          tejeswinikolluri18@email.com
        </p>
      </header>

      {/* Education */}

      <section className="section">

        <h2>Education</h2>

        <div className="education">

          <h3>Master of Science in Computer Science</h3>

          <p>
            City University of Seattle |
            Seattle, WA |
            Expected Summer 2027
          </p>

          <p>GPA: 3.8/4.0</p>

          <br />

          <h3>Bachelor of Technology in Electronics & Communication</h3>

          <p>
            Gitam University |
            India |
            2022
          </p>

          <p>GPA: 3.9/4.0</p>

        </div>

      </section>

      {/* Skills */}

      <section className="section">

        <h2>Skills</h2>

        <div className="skills">

          <p>
            Programming languages:
            Python, Java, SQL, JavaScript, C++
          </p>

          <p>
            Frameworks and libraries:
            React, Node.js, Express.js
          </p>

          <p>
            Database systems:
            MySQL, MongoDB
          </p>

          <p>
            Cloud Platforms:
            AWS, Azure, Google Cloud
          </p>

          <p>
            Version Control:
            Git, GitHub
          </p>

        </div>

      </section>

      {/* Experience */}

      <section className="section">

        <h2>Work Experience</h2>

        <div className="experience">

          <h3>Data Analyst</h3>

          <p>
            3 Years Professional Experience
          </p>

          <p>
            Developed dashboards using Tableau and Power BI.
          </p>

          <p>
            Built SQL reports for business analysis.
          </p>

          <p>
            Automated reporting using Python.
          </p>

        </div>

      </section>

      {/* Projects */}

      <section className="section">

        <h2>Projects</h2>

        <div className="projects">

          <h3>Resume Website</h3>

          <p>
            Built a personal resume website using React.
          </p>

          <p>

            Source code:

            <a
              href="https://github.com/Tejeswini-18/MyResume"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://github.com/Tejeswini-18/MyResume
            </a>

          </p>

          <br />

          <h3>Traffic Management System</h3>

          <p>
            Developed an AWS cloud application for traffic monitoring.
          </p>

          <p>

            Source code:

            <a
              href="https://github.com/yourusername/traffic-system"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://github.com/yourusername/traffic-system
            </a>

          </p>

        </div>

      </section>

    </div>
  );
};

export default Resume;