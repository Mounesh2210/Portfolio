import React from 'react';
import './About.css'

function About() {
  const highlights = [
    "Problem Solver",
    "Focus on writing clean and efficient code",
    "Always Learning New technologies"
    
  ];

  const services = [
    {
      icon: "ri-global-line",
      title: "Web Development",
      description: "Building fast, responsive and scalable web applications."
    },
    {
      icon: "ri-server-line",
      title: "Backend Development",
      description: "Creating robust APIs and server-side applications."
    },
    {
      icon: "ri-layout-masonry-line",
      title: "Software Developer",
      description: "Converting ideas into into real Products."
    }
  ];

  return (
    <section id='about' className='about'>

      <div className='overview-container'>

        <div className='about-column'>
          <h2 className="section-heading">About Me</h2>
          <div className="about-text-content">
            <p>
              I'm a full stack developer who loves building products that make an impact. 
              I specialize in JavaScript ecosystem and enjoy solving complex problems.
            </p>
          </div>

          <ul className="mini-highlights-list">
            {highlights.map((item, index) => (
              <li key={index} className="mini-highlight-item">
                <i className="ri-checkbox-circle-line highlight-purple-icon"></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button className="more-about-btn">More About Me</button>

        </div>

        {/* <div className='about-right'>
          <span><h4> I'm Python Developer</h4></span> <br/>
          <p>I'm a full stack developer with 1+ years of experience building web applications using modern techologies.
            I enjoy turning ideas into real Products.
          </p>
          <li></li>
        </div> */}
        <div className="services-column">
          <h2 className="section-heading">What I Do</h2>
          
          <div className="services-card-wrapper">
            {services.map((service, index) => (
              <div key={index} className="service-row-item">
                <div className="service-icon-box">
                  <i className={service.icon}></i>
                </div>
                <div className="service-text-box">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>  

      </div>
    </section>
  )
}

export default About