import React from 'react';
import './Skills.css';

function Skills() {

  const skillList = [
    { name: "HTML5", icon: "ri-html5-fill" },
    { name: "CSS3", icon: "ri-css3-fill" },
    { name: "Bootstrap", icon: "ri-bootstrap-fill" },
    { name: "JavaScript", icon: "ri-javascript-line" },
    { name: "React JS", icon: "ri-reactjs-fill" },
    { name: "Python", icon: "fa-brands fa-python" },
    { name: "Django", icon: "ri-instance-fill" }, 
    { name: "RESTful APIs", icon: "ri-git-fork-line" },
    { name: "Flask", icon: 'fa fa-flask' }, 
    { name: "Flask APIs", icon: "ri-git-branch-line" },
    { name: "MySQL", icon: "ri-database-2-fill" },
    { name: "Git & GitHub", icon: "ri-github-fill" },
    { name: "Docker", icon: "fa-brands fa-docker" }
  ];

  return (
    <section id='skills' className='skills'>
      <div className='skilld-title'>Skills & Technologies</div>

      <div className='skills-grid-container'>
        {skillList.map((skill, index) => (
          <div key={index} className='skill-card'>
            <div className='skill-icon-wrapper'>
              <i className={skill.icon}></i>
            </div>
            <h3 className='skill-card-name'>{skill.name}</h3>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Skills