// import React from 'react'
// import './About.css'
// import { FaEnvelope, FaBehance, FaInstagram, FaWhatsapp } from "react-icons/fa";

// const About = () => {
//   return (
//     <div className='about-containe'>
//       <div className='about'>
//         <div className="about-left">
//           <img src="/assets/mostafa.png" alt="Mostafa" />
//         </div>

//         <div className="about-right">
//           <img src="/assets/Star 4 3.png" alt="Star" />
//           <h1>HELLO!</h1>
//           <p>
//             I’m Mostafa Elrayan – a UI/UX designer with over 2 years of experience. 
//             I turn ideas into smooth, engaging user experiences that strike a balance between visual appeal and functionality.
//             I’ve worked with clients across different industries, including the Saudi and GCC market, 
//             always aiming to create designs that just make sense for the user.
//             <br /><br />
//             For me, design is not just how it looks – it’s how it solves real problems in smart, simple ways.
//           </p>
//           <h1>CONTACT</h1>

//           <div className="contact">
//             <a href="mailto:mostafaelrayan15@gmail.com" className="contact-item">
//               <div className="icon">
//                 <FaEnvelope />
//               </div>
//                mostafaelrayan15@gmail.com 
//             </a>

//             <a href="https://instagram.com/elrayan772" target="_blank" rel="noreferrer" className="contact-item">
//               <div className="icon">
//                 <FaInstagram />
//               </div>
//                instagram.com/elrayan772
//             </a>
//             <a href="https://www.behance.net/mostafaelrayan" target="_blank" rel="noreferrer" className="contact-item">
//               <div className="icon">
//                 <FaBehance />
//               </div>
//               behance.net/mostafaelrayan
//             </a>


//             <a href="https://wa.me/201009504783" target="_blank" rel="noreferrer" className="contact-item">
//               <div className="icon">
//                 <FaWhatsapp />
//               </div>
//               +20 01009504783
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default About

import React, { useEffect, useRef } from 'react'
import './About.css'
import { FaEnvelope, FaBehance, FaInstagram, FaWhatsapp } from "react-icons/fa";

const About = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-show");
          } else {
            entry.target.classList.remove("animate-show"); // يشتغل كل مرة
          }
        });
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current);
      }
    };
  }, []);

  return (
    <div className='about-containe' ref={aboutRef}>
      <div className='about'>
        <div className="about-left">
          <img src="/assets/mostafa.png" alt="Mostafa" />
        </div>

        <div className="about-right">
          <img src="/assets/Star 4 3.png" alt="Star" />
          <h1>HELLO!</h1>
          <p>
            I’m Mostafa Elrayan – a UI/UX designer with over 2 years of experience. 
            I turn ideas into smooth, engaging user experiences that strike a balance between visual appeal and functionality.
            I’ve worked with clients across different industries, including the Saudi and GCC market, 
            always aiming to create designs that just make sense for the user.
            <br /><br />
            For me, design is not just how it looks – it’s how it solves real problems in smart, simple ways.
          </p>
          <h1>CONTACT</h1>

          <div className="contact">
            <a href="mailto:mostafaelrayan15@gmail.com" className="contact-item">
              <div className="icon"><FaEnvelope /></div>
              mostafaelrayan15@gmail.com 
            </a>

            <a href="https://instagram.com/elrayan772" target="_blank" rel="noreferrer" className="contact-item">
              <div className="icon"><FaInstagram /></div>
              instagram.com/elrayan772
            </a>

            <a href="https://www.behance.net/mostafaelrayan" target="_blank" rel="noreferrer" className="contact-item">
              <div className="icon"><FaBehance /></div>
              behance.net/mostafaelrayan
            </a>

            <a href="https://wa.me/201009504783" target="_blank" rel="noreferrer" className="contact-item">
              <div className="icon"><FaWhatsapp /></div>
              +20 01009504783
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
