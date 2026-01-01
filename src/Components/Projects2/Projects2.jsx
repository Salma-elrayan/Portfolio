// import React from 'react'
// import './Projects2.css'
// function Projects2() {
//   return (
   
//       <div className="project-container">
      
//       <div className="projects">
//         <div className='star'>

//            <img src="/assets/Star 4 3.png" alt="Star" />
//         <h2 className="projects-title">Mobile App Projects</h2>
//         <p className="projects-subtitle">
//           Kafo, Hosary, Yello, Dafa'at, Adda Smart City App, Grocery App
//         </p>
//       </div>
//         <div className="projects-grid">
//           {/* Kafo */}
//           <div className="project-card">
//             <img src="/assets/cover44.png" alt="Kafo App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Dafaat</h3>
//               <p className="project-desc">
//             Dofaat is a digital payment management tool de...
//               </p>
//               <div className="project-footer">
//                 <a
//                   href="https://www.figma.com/file/xxxx"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="project-btn"
//                 >
//                   View in Figma
//                 </a>
//                 <span className="project-date">2 months ago</span>
//               </div>
//             </div>
//           </div>

//           {/* Hasry */}
//           <div className="project-card">
//             <img src="/assets/Wireframe - 1;.png" alt="Hasry App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Campany of Creativityin..</h3>
//               <p className="project-desc">
//           A dedicated interface within a school manageme...
//               </p>
//               <div className="project-footer">
//                 <a
//                   href="https://www.figma.com/file/yyyy"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="project-btn"
//                 >
//                   View in Figma
//                 </a>
//                 <span className="project-date">2 months ago</span>
//               </div>
//             </div>
//           </div>
// </div>
// </div>
// </div>
//   )
// }

// export default Projects2
import React, { useEffect, useRef } from 'react';
import './Projects2.css';

function Projects2() {
  const projectsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-show-project2');
          } else {
            entry.target.classList.remove('animate-show-project2');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (projectsRef.current) observer.observe(projectsRef.current);

    return () => {
      if (projectsRef.current) observer.unobserve(projectsRef.current);
    }
  }, []);

  return (
    <div className="project-container" ref={projectsRef}>
      <div className="projects">
        <div className='star'>
          <img src="/assets/Star 4 3.png" alt="Star" />
          <h2 className="projects-title">Mobile App Projects</h2>
          <p className="projects-subtitle">
            Kafo, Hosary, Yello, Dafa'at, Adda Smart City App, Grocery App
          </p>
        </div>

        <div className="projects-grid">
          {/* Dafaat */}
          <div className="project-card">
            <img src="/assets/cover44.png" alt="Kafo App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Dafaat</h3>
              <p className="project-desc">
                Dofaat is a digital payment management tool de...
              </p>
              <div className="project-footer">
                <a
                  href="https://www.figma.com/file/xxxx"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  View in Figma
                </a>
                <span className="project-date">2 months ago</span>
              </div>
            </div>
          </div>

          {/* Hasry */}
          <div className="project-card">
            <img src="/assets/Wireframe - 1;.png" alt="Hasry App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Company of Creativityin..</h3>
              <p className="project-desc">
                A dedicated interface within a school manageme...
              </p>
              <div className="project-footer">
                <a
                  href="https://www.figma.com/file/yyyy"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  View in Figma
                </a>
                <span className="project-date">2 months ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects2;
