import useReveal from './useReveal';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import AboutMe from './components/Aboute/AboutMe';
import Contact from './components/Contact/Contact';

function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Home />
        <Projects />
        <Experience />
        <Skills />
        <AboutMe />
        <Contact />
      </main>
      <footer className="footer container">© {new Date().getFullYear()} Abduvaliev Muydinkhon</footer>
    </>
  );
}

export default App;
