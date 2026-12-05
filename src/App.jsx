import './App.css';

import Contact from './components/Contact/Contact';
import Header from './components/Header/Header';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Home from './components/Home/Home';
import AboutMe from './components/Aboute/AboutMe';
import Experience from './components/Experience/Experience';


function App() {
  return (
    <div className="App">
    <Header/>
      <Home/>
      <AboutMe/>
      <Experience/>
      <Skills/>
      <Projects/>
      <Contact/>
    </div>
  );
}

export default App;
