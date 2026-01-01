// import React from 'react'
// import './Title.css'

// const Title = ({ starTop, starBottom, heading, content }) => {
//   return (
//     <div className='title-containe'>
//       <img src={starTop} alt="Decorative star" className="resume-starss" />
//       <h1>{heading}</h1>
//       <p>{content}</p>
//       <img src={starBottom} alt="star" className="degree-starss" />
//     </div>
//   )
// }

// export default Title
import React, { useRef, useEffect } from 'react';
import './Title.css'

const Title = ({ starTop, starBottom, heading, content }) => {
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-show-title');
          } else {
            entry.target.classList.remove('animate-show-title');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (titleRef.current) observer.observe(titleRef.current);

    return () => {
      if (titleRef.current) observer.unobserve(titleRef.current);
    }
  }, []);

  return (
    <div className='title-containe' ref={titleRef}>
      <img src={starTop} alt="Decorative star" className="resume-starss" />
      <h1>{heading}</h1>
      <p>{content}</p>
      <img src={starBottom} alt="star" className="degree-starss" />
    </div>
  );
}

export default Title;
