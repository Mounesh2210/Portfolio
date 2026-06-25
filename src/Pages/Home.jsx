import React from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import './Home.css';
import Photo from '../assets/Portfolio.png';

function Home() {
    const [text] = useTypewriter({
        words: ['Full Stack Developer.', 'Software Developer.'],
        loop: true,          
        typeSpeed: 100,      
        deleteSpeed: 60,     
        delaySpeed: 1500,    
    });

  return (
    <div className="home-page-container">
      <section id="home" className='Home'>
        <div className='home-left'>
            <h2><span>Hey, I'm</span></h2>
            <h1><b>Mounesh</b></h1> 

            <div className="typing-wrapper">
                <span className="dynamic-text">{text}</span>
                <Cursor cursorColor="#ff6600" />
            </div>
            <p>I build scalable and secure web applications with modern technologies and great user experiences.</p>

            <div className="home-buttons">
              <a href="#project" className="cta-btn fill-btn">View My Work</a>
              {/* FIXED BUG: Cleaned up dual class assignment here */}
              <a href="/MouneshV.pdf" download="Mounesh-Resume.pdf" className="cta-btn outline-btn"> 
                Download CV &nbsp;<span><i className="ri-download-line"></i></span>
              </a>
            </div>

            <div className="social-row">
                <a href="https://github.com/Mounesh2210" target="_blank" rel="noreferrer" className="social-circles">
                    <i className="ri-github-fill"></i>
                </a>
                <a href="https://www.linkedin.com/in/mounesh-vaiyapurisamy-417871282/" target="_blank" rel="noreferrer" className="social-circles">
                    <i className="ri-linkedin-fill"></i>
                </a>
                <a href="https://wa.me/919791731075" target="_blank" rel="noopener noreferrer" className="social-circles">
                    <i className="ri-whatsapp-line"></i>
                </a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mouneshvaiyapurisamy@gmail.com" target="_blank" rel="noopener noreferrer" className="social-circles">
                    <i className="ri-mail-fill"></i>
                </a>
            </div>
        </div>

        <div className='home-right'>
            <div className='circle'>
                <img src={Photo} alt="Mounesh Portrait" className='portrait-img'/>
            </div>
        </div>
      </section>

      <div className='home-card'>
          <div className='homecard'>
              <span><b>1+</b></span> <br />
              <label>Years Experience</label>
          </div>
          <div className='homecard'>
              <span><b>6+</b></span> <br />
              <label>Projects Completed</label>
          </div>
          <div className='homecard'>
              <span><b>5+</b></span> <br />
              <label>Technologies</label>
          </div>
          <div className='homecard'>
              <span><b>1+</b></span> <br />
              <label>Products Developed</label>
          </div>
      </div>
    </div>
  )
}

export default Home;