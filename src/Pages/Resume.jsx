import React from 'react'

function Resume() {
  return (
    // <section id='resume' style={{width:"100%",height:"100vh"}}>
    //     <iframe src="/public/MouneshV.pdf"></iframe>
    // </section>
    <section id='resume' style={{ width: "100%", height: "100vh" }}>
      {/* This looks directly into your public folder root at runtime */}
      <iframe 
        src="/MouneshV.pdf" 
        width="100%" 
        height="100%" 
        title="Mounesh Resume"
        style={{ border: "none" }}
      />
    </section>
  )
}

export default Resume