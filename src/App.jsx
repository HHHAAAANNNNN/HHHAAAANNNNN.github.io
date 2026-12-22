import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TechTicker from "./components/TechTicker";
import CustomCursor from "./components/CustomCursor";
import CustomScrollbar from "./components/CustomScrollbar";
import SmoothScroll from "./components/SmoothScroll";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Socials from "./sections/Socials";

const CURSOR_STORAGE_KEY = "farhan-porto:cursor";

function readCursorPreference() {
  try {
    return window.localStorage.getItem(CURSOR_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export default function App() {
  const [cursorEnabled, setCursorEnabled] = useState(readCursorPreference);

  // Simpan preferensi kursor kustom agar bertahan setelah reload.
  useEffect(() => {
    try {
      window.localStorage.setItem(
        CURSOR_STORAGE_KEY,
        cursorEnabled ? "on" : "off",
      );
    } catch {
      // Abaikan bila storage tidak tersedia (mis. mode privat).
    }
  }, [cursorEnabled]);

  return (
    <>
      <CustomCursor enabled={cursorEnabled} />
      <CustomScrollbar />
      <SmoothScroll />

      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>

      <Navbar
        cursorEnabled={cursorEnabled}
        onToggleCursor={() => setCursorEnabled((value) => !value)}
      />

      <main id="main">
        <Hero />
        <TechTicker />
        <About />
        <Experience />
        <TechStack />
        <Projects />
        <Socials />
      </main>

      <Footer />
    </>
  );
}
