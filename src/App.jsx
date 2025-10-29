import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Welcome from "./components/Welcome";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    if (showWelcome) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showWelcome]);

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
  };

  return (
    <div className="App">
      <AnimatePresence>{showWelcome && <Welcome onComplete={handleWelcomeComplete} />}</AnimatePresence>

      {!showWelcome && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Navbar />
          <Home />
          <About />
          <Education />
          <Skills />
          <Contact />
        </motion.div>
      )}
    </div>
  );
}

export default App;
