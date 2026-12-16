
import Navbar from "./components/layout/Navbar";
import About from "./features/about/About";
import Contact from "./features/contact/Contact";
import Hero from "./features/hero/Hero";
import Projects from "./features/projects/Projects";
import TechStack from "./features/skills/TechStack";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <TechStack />
        <About />
        <Contact />       
      </main>
    </>
  );
}

export default App;
