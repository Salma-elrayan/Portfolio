// import React from 'react'
// import './Index.css'

// const Index = () => {
//   return (
//     <div className='index-container'>
//       <div className='index'>
//         <div className='header-index'>
//           <img src="/assets/Star 4 3.png" alt="Star" />
//           <h2 className='index-title'>INDEX</h2>
//           <p className='index-info'>Mobile App | Web Design | Sporty Design</p>
//         </div>

//         <div className='index-content'>
//           <div className='info'>
//             <p className='info-items'>
//               <span className='num1'>01.</span>
//               <span className='num2'>Mobile Design</span>
//               <span className='content'>Kafo • Hasry • Yelo • Dafaat • Adda • Grocery App • Quran App</span>
//             </p>

//             <p className='info-items'>
//               <span className='num1'>02.</span>
//               <span className='num2'>Web Design</span>
//               <span className='content'>Daffat • Company of Creativity in Development Schools</span>
//             </p>

//             <p className='info-items'>
//               <span className='num1'>03.</span>
//               <span className='num2'>Social Media Design</span>
//               <span className='content'>Golden Boy Academ  </span>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Index
import React, { useEffect, useRef } from 'react'
import './Index.css'

const Index = () => {
  const indexRef = useRef(null);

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

    if (indexRef.current) {
      observer.observe(indexRef.current);
    }

    return () => {
      if (indexRef.current) {
        observer.unobserve(indexRef.current);
      }
    };
  }, []);

  return (
    <div className='index-container' ref={indexRef}>
      <div className='index'>
        <div className='header-index'>
          <img src="/assets/Star 4 3.png" alt="Star" />
          <h2 className='index-title'>INDEX</h2>
          <p className='index-info'>Mobile App | Web Design | Sporty Design</p>
        </div>

        <div className='index-content'>
          <div className='info'>
            <p className='info-items'>
              <span className='num1'>01.</span>
              <span className='num2'>Mobile Design</span>
              <span className='content'>Kafo • Hasry • Yelo • Dafaat • Adda • Grocery App • Quran App</span>
            </p>

            <p className='info-items'>
              <span className='num1'>02.</span>
              <span className='num2'>Web Design</span>
              <span className='content'>Daffat • Company of Creativity in Development Schools</span>
            </p>

            <p className='info-items'>
              <span className='num1'>03.</span>
              <span className='num2'>Social Media Design</span>
              <span className='content'>Golden Boy Academ</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Index
