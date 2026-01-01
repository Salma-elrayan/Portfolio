// import React from 'react'
// import './Resume.css'
// const Resume = () => {
//   return (
//     <div className='resume-container'>
//         <div className='resume'>
//          <div className="resume-header">
//       <img src="/assets/Star 4 3.png" alt="Star" />
//         <h2 className="resume-title">RESUME</h2>
//       </div>
//       <div className="resume-content">
//         {/* Personal Info */}
//         <div className="personal-info">
//           <h3 className="section-title">Personal Info</h3>
//           <p className="info-item">
//             <span className="info-label">Name:</span> Mostafa Khaled Elrayan
//           </p>
//           <p className="info-item">
//             <span className="info-label">Date of Birthday:</span> 11/9/2001
//           </p>
//           <p className="info-item">
//             <span className="info-label">Phone:</span> +20 01009504783
//           </p>
//           <p className="info-item">
//             <span className="info-label">Address:</span> Cairo - Egypt
//           </p>
//         </div>

//         {/* Education */}
//         <div className="education">
//           <h3 className="section-title">Education</h3>
//           <p className="education-university">
//             Modern University for Technology & Information - MTI
//           </p>
//           <p className="education-years">2020 - 2024</p>
//           <p className="education-degree">
//             Bachelor's degree{" "}
//             {/* <img src="/assets/STAR 54.png" alt="star" className="degree-star" />  */}
//              </p>
//           <p className="education-bootcamp">
//             UI/UX Design Bootcamp - Semicorner
//           </p>
//         </div>
//     </div>
//     </div>
    
//     <div className="skills">
//   <h2 className="skills-title">Skills</h2>

//   {/* Icons Row */}
//   <div className="skills-icons">
//     {/* Column for Figma + PS */}
//     <div className="skill-column">
//       <div className="skill-item">
//         <img src="/assets/FIGMA 23.png" alt="Figma" className="skill-icon" />
//         <p>Figma</p>
//       </div>
//       <div className="skill-item">
//         <img src="/assets/PS.png" alt="Adobe Photoshop" className="skill-icon" />
//         <p>Adobe Photoshop</p>
//       </div>
//     </div>

//     {/* Column for Adobe XD */}
//     <div className="skill-column">
//       <div className="skill-item">
//         <img src="/assets/AD XD.png" alt="Adobe XD" className="skill-icon" />
//         <p>Adobe XD</p>
//       </div>
//     </div>
//   </div>

//   {/* Skills List */}
//   <div className="skills-lists">
//     <ul className="skills-list">
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Understanding and implementation of visual
//         <br/> and interaction design principles.
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         UX Research
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         User Flows
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Prototyping
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Responsive Design
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Design Tokens
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Micro-interactions
//       </li>
//     </ul>

//     <ul className="skills-list">
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Understanding of accessibility and inclusivity
//         <br/> best practice for digital design.
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Usability Testing
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Design Systems
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         UX Research
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Mobile App Design (iOS & Android)
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Web Design
//       </li>
//       <li>
//         <img src="/assets/ROW.png" alt="" className="bullet-icon" />
//         Accessibility (Basic)
//       </li>
//     </ul>
//   </div>
// </div>


//     </div>
//   )
// }

// export default Resume
import React, { useEffect, useRef } from 'react'
import './Resume.css'

const Resume = () => {
  const resumeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-show");
          } else {
            entry.target.classList.remove("animate-show");
          }
        });
      },
      { threshold: 0.2 }
    );

    if (resumeRef.current) {
      observer.observe(resumeRef.current);
    }

    return () => {
      if (resumeRef.current) {
        observer.unobserve(resumeRef.current);
      }
    };
  }, []);

  return (
    <div className='resume-container' ref={resumeRef}>
      <div className='resume'>
        <div className="resume-header">
          <img src="/assets/Star 4 3.png" alt="Star" />
          <h2 className="resume-title">RESUME</h2>
        </div>

        <div className="resume-content">
          {/* Personal Info */}
          <div className="personal-info">
            <h3 className="section-title">Personal Info</h3>
            <p className="info-item"><span className="info-label">Name:</span> Mostafa Khaled Elrayan</p>
            <p className="info-item"><span className="info-label">Date of Birthday:</span> 11/9/2001</p>
            <p className="info-item"><span className="info-label">Phone:</span> +20 01009504783</p>
            <p className="info-item"><span className="info-label">Address:</span> Cairo - Egypt</p>
          </div>

          {/* Education */}
          <div className="education">
            <h3 className="section-title">Education</h3>
            <p className="education-university">Modern University for Technology & Information - MTI</p>
            <p className="education-years">2020 - 2024</p>
            <p className="education-degree">Bachelor's degree</p>
            <p className="education-bootcamp">UI/UX Design Bootcamp - Semicorner</p>
          </div>
        </div>
      </div>

      <div className="skills">
        <h2 className="skills-title">Skills</h2>

        {/* Icons Row */}
        <div className="skills-icons">
          <div className="skill-column">
            <div className="skill-item">
              <img src="/assets/FIGMA 23.png" alt="Figma" className="skill-icon" />
              <p>Figma</p>
            </div>
            <div className="skill-item">
              <img src="/assets/PS.png" alt="Adobe Photoshop" className="skill-icon" />
              <p>Adobe Photoshop</p>
            </div>
          </div>

          <div className="skill-column">
            <div className="skill-item">
              <img src="/assets/AD XD.png" alt="Adobe XD" className="skill-icon" />
              <p>Adobe XD</p>
            </div>
          </div>
        </div>

        {/* Skills List */}
        <div className="skills-lists">
          <ul className="skills-list">
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Understanding and implementation of visual <br/> and interaction design principles.</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />UX Research</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />User Flows</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Prototyping</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Responsive Design</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Design Tokens</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Micro-interactions</li>
          </ul>

          <ul className="skills-list">
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Understanding of accessibility and inclusivity <br/> best practice for digital design.</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Usability Testing</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Design Systems</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />UX Research</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Mobile App Design (iOS & Android)</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Web Design</li>
            <li><img src="/assets/ROW.png" alt="" className="bullet-icon" />Accessibility (Basic)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Resume
