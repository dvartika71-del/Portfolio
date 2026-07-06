import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skill from "./components/Skill";
import Projects from "./components/Projects";
import Wordexperience from "./components/Wordexperience";
import Certificate from "./components/Certificate";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skill />
      <Projects />
      <Wordexperience />
      <Certificate />
      <Contact />
    </>
  );
}

export default App;