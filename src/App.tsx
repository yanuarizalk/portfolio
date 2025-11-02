import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { Element } from 'react-scroll';
import './App.css';

function App() {
  return (
    <div className="bg-background-dark font-body text-text-body antialiased h-full">
      <Navbar />
      <main className="h-full overflow-y-scroll snap-y snap-mandatory">
        <Element name="about">
          <About />
        </Element>
        <Element name="projects">
          <Projects />
        </Element>
        <Element name="contact">
          <Contact />
        </Element>
      </main>
    </div>
  );
}

export default App;
