// import React from 'react'
// import './Projects.css'

// const Projects = () => {
//   return (
//     <div className="project-container">
      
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
//             <img src="/assets/cover.png" alt="Kafo App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Kafo - Ecommerce</h3>
//               <p className="project-desc">
//                 The Kafu app aims to provide a seamless and easy...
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
//                 <span className="project-date">12 months ago</span>
//               </div>
//             </div>
//           </div>

//           {/* Hasry */}
//           <div className="project-card">
//             <img src="/assets/cover 1.png" alt="Hasry App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Hasry</h3>
//               <p className="project-desc">
//                 Hasry is a digital solution designed to modernize t....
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

//           {/* Yello */}
//           <div className="project-card">
//             <img src="/assets/cover3.png" alt="Yello App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Yello</h3>
//               <p className="project-desc">
//                 Yello is a fast, user-friendly app that allows users...
//               </p>
//               <div className="project-footer">
//                 <a
//                   href="https://www.figma.com/file/zzzz"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="project-btn"
//                 >
//                   View in Figma
//                 </a>
//                 <span className="project-date">4 months ago</span>
//               </div>
//             </div>
//           </div>

//           {/* Adda Smart City */}
//           <div className="project-card">
//             <img src="/assets/Frame 200.png" alt="Adda Smart City App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Adda-Smart City</h3>
//               <p className="project-desc">
//                 ADDA is an all-in-one smart city app designed to si...
//               </p>
//               <div className="project-footer">
//                 <a
//                   href="https://www.figma.com/file/aaaa"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="project-btn"
//                 >
//                   View in Figma
//                 </a>
//                 <span className="project-date">5 months ago</span>
//               </div>
//             </div>
//           </div>

//           {/* Dafaat */}
//           <div className="project-card">
//             <img src="/assets/cover44.png" alt="Dafaat App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Dafaat</h3>
//               <p className="project-desc">
//                 Dafaat is a digital payment management tool de...
//               </p>
//               <div className="project-footer">
//                 <a
//                   href="https://www.figma.com/file/bbbb"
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

//           {/* Grocery App */}
//           <div className="project-card">
//             <img src="/assets/Desktop - 133.png" alt="Grocery App Cover" className="project-image" />
//             <div className="project-info">
//               <h3 className="project-title">Grocery App</h3>
//               <p className="project-desc">
//                 Grocery App - Online Grocery Shopping Applic...
//               </p>
//               <div className="project-footer">
//                 <a
//                   href="https://www.figma.com/file/cccc"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="project-btn"
//                 >
//                   View in Figma
//                 </a>
//                 <span className="project-date">4 months ago</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Projects
import React, { useEffect, useRef } from 'react';
import './Projects.css';

const Projects = () => {
  const projectsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-show-project');
          } else {
            entry.target.classList.remove('animate-show-project');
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
          {/* Kafo */}
          <div className="project-card">
            <img src="/assets/cover.png" alt="Kafo App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Kafo - Ecommerce</h3>
              <p className="project-desc">
                The Kafu app aims to provide a seamless and easy...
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
                <span className="project-date">12 months ago</span>
              </div>
            </div>
          </div>

          {/* Hasry */}
          <div className="project-card">
            <img src="/assets/cover 1.png" alt="Hasry App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Hasry</h3>
              <p className="project-desc">
                Hasry is a digital solution designed to modernize t....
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

          {/* Yello */}
          <div className="project-card">
            <img src="/assets/cover3.png" alt="Yello App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Yello</h3>
              <p className="project-desc">
                Yello is a fast, user-friendly app that allows users...
              </p>
              <div className="project-footer">
                <a
                  href="https://www.figma.com/file/zzzz"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  View in Figma
                </a>
                <span className="project-date">4 months ago</span>
              </div>
            </div>
          </div>

          {/* Adda Smart City */}
          <div className="project-card">
            <img src="/assets/Frame 200.png" alt="Adda Smart City App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Adda-Smart City</h3>
              <p className="project-desc">
                ADDA is an all-in-one smart city app designed to si...
              </p>
              <div className="project-footer">
                <a
                  href="https://www.figma.com/file/aaaa"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  View in Figma
                </a>
                <span className="project-date">5 months ago</span>
              </div>
            </div>
          </div>

          {/* Dafaat */}
          <div className="project-card">
            <img src="/assets/cover44.png" alt="Dafaat App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Dafaat</h3>
              <p className="project-desc">
                Dafaat is a digital payment management tool de...
              </p>
              <div className="project-footer">
                <a
                  href="https://www.figma.com/file/bbbb"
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

          {/* Grocery App */}
          <div className="project-card">
            <img src="/assets/Desktop - 133.png" alt="Grocery App Cover" className="project-image" />
            <div className="project-info">
              <h3 className="project-title">Grocery App</h3>
              <p className="project-desc">
                Grocery App - Online Grocery Shopping Applic...
              </p>
              <div className="project-footer">
                <a
                  href="https://www.figma.com/file/cccc"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  View in Figma
                </a>
                <span className="project-date">4 months ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects;
