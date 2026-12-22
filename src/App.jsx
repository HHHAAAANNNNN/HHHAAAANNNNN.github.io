import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TechTicker from "./components/TechTicker";
import CursorGlow from "./components/CursorGlow";

import Hero from "./sections/Hero";
import About from "./sections/About";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Socials from "./sections/Socials";

export default function App() {
  return (
    <>
      <CursorGlow />

      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <TechTicker />
        <About />
        <TechStack />
        <Projects />
        <Socials />
      </main>

      <Footer />
    </>
  );
}
