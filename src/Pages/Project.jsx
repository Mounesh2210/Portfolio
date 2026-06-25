import React from 'react';
import './Project.css';

import ecom from '../assets/image.png';
import loan from '../assets/image11.png'

function Project() {
  return (
    <section id='projects' className='project'>
      <div className='project-title'>My Projects</div>

      <div className='body'>
        <div className='project-card'>
          <img src={ecom} alt="" />
          <h3>e-commerce Website for Store</h3>
          <span>Python</span><span>Django</span><span>Html</span>
          <p>A full-stack e-commerce plathform with Scanning ,Generat Bill and payment intergration admin dashboard.</p>
        </div>
        <div className='project-card'>
          <img src={loan} alt="" />
          <h3>Loan Application (SaaS)</h3>
          <span>React.js</span><span>JavaScript</span><span>Python</span><span>Flask</span><br />
          <p>Analysing Dashboard for loan purpose</p>
        </div>
        {/* <div className='project-card'></div> */}
      </div>

    </section>
  )
}

export default Project