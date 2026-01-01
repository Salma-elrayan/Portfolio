// import React from 'react';
import Hero from './Components/Hero/Hero';
import About from './Components/About/About';
import Resume from './Components/Resume/Resume';
import Index from './Components/Index/Index';
import Title from './Components/Title/Title';
import Projects from './Components/Projects/Projects';
import Projects2 from './Components/Projects2/Projects2';
import Media from './Components/Media/Media';

function App() {
  return (
    <div>
      <Hero />
      <About />
      <Resume />
      <Index />

      {/* نسخة واحدة بس من Title */}
      <Title
        starTop="/assets/Star 4 3.png"
        starBottom="/assets/STAR 54.png"
        heading="MOBILE DESIGN"
        content="Kafo \ Hasry \ Yelo \ Dafaat \ Adda \ Grocery App \ Quran App"
      />
      <Projects/>
      <Title
        starTop="/assets/Star 4 3.png"
        starBottom="/assets/STAR 54.png"
        heading="WEB DESIGN"
        content="Daffat \ Company of Creativity in Development Schools"
      />
      <Projects2/>
      <Title
        starTop="/assets/Star 4 3.png"
        starBottom="/assets/STAR 54.png"
        heading="SOCIAL MEDIA DESIGN"
        content="Golden Boy Academy "
      />
      <Media/>
    </div>
  );
}

export default App;
