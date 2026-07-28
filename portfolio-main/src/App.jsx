import { useState, useEffect } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";

// New Components
import LoadingScreen from "./components/LoadingScreen";
import Background from "./components/Background";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import AIStack from "./components/AIStack";
import About from "./components/About";
import Projects from "./components/Projects";
import SkillsCloud from "./components/SkillsCloud";
import ExperienceTimeline from "./components/ExperienceTimeline";
import MinimalContact from "./components/MinimalContact";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Setup Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-accent-purple/30">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <>
          <Background />
          <Navigation />
          <main>
            <Hero />
            <AIStack />
            <About />
            <Projects />
            <SkillsCloud />
            <ExperienceTimeline />
            <MinimalContact />
          </main>
        </>
      )}
    </div>
  );
}
