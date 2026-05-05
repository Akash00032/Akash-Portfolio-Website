import { useEffect, useState } from "react";
import About from "./components/About";
import AIAssistant from "./components/AIAssistant";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Nav from "./components/Nav";
import Preloader from "./components/Preloader";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import useScrollProgress from "./hooks/useScrollProgress";
import useTheme from "./hooks/useTheme";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const { theme, toggle } = useTheme();
  const prog = useScrollProgress();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader done={loaded} />
      <div className="scroll-prog" style={{ width: `${prog}%` }} />
      <Nav theme={theme} toggleTheme={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <AIAssistant />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
