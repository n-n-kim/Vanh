import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Leadership } from "./components/Leadership";
import { Achievements } from "./components/Achievements";
import { Skills } from "./components/Skills";
import { CareerVision } from "./components/CareerVision";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

/* MARKER-MAKE-KIT-INVOKED */

export default function App() {
  return (
    <div
      className="dark"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        background: "#0a0a0a",
        color: "#ffffff",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #3b82f6; }
        ::selection { background: rgba(59,130,246,0.25); color: #fff; }
      `}</style>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Leadership />
        <Achievements />
        <Skills />
        <CareerVision />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
