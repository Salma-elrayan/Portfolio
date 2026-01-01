// import "./hero.css";

// const Hero = () => {
//   return (
//     <section className="hero-container">
//       <div className="hero-text">
//         <div className="word-with-overlay">
//           <p className="port-line"><img src="/assets/Star 4 3.png" alt="Star" />PORT</p>

//           {/* <div className="p-vertical-text">
//          <div>Mostafa elrayan</div>
//          <div>2025</div>
//           </div> */}
//         </div>

//         <div className="word-with-overlay">
//           <p className="folio-line">
//             <span className="letter-f">F</span>
//             <span className="letter-o">O</span>
//             <span>LIO</span> 
//           </p>  <img src="/assets/STAR 54.png" alt="star" className="degree-stars" />
//           {/* <div className="f-inside-text">
//             <div>UI/UX</div>
//             <div>DESIGNER</div>
//           </div> */}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { useEffect, useRef } from "react";
import "./hero.css";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-show");
          } else {
            entry.target.classList.remove("animate-show");
          }
        });
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current);
    };
  }, []);

  return (
    <section className="hero-container" ref={heroRef}>
      <div className="hero-text">
        {/* PORT */}
        <div className="word-with-overlay">
          <p className="port-line">
            <img src="/assets/Star 4 3.png" alt="Star" className="ss" />
            PORT
          </p>
        </div>

        {/* FOLIO */}
        <div className="word-with-overlay">
          <p className="folio-line">
            <span className="letter-f">F</span>
            <span className="letter-o">O</span>
            <span className="letter-l">L</span>
            <span className="letter-i">I</span>
            <span className="letter-o2">O</span>
          </p>
          <img
            src="/assets/STAR 54.png"
            alt="star"
            className="degree-stars"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
