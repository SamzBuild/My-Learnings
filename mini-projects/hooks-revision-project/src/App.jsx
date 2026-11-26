import { useState, useEffect } from "react";
import Welcome from "./components/Welcome";
import { AnimatePresence } from "motion/react";

function App() {
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    setWelcome(true);
    const timeID = setTimeout(() => {
      setWelcome(false);
    }, 5000);
    return () => {
      clearTimeout(timeID);
    };
  }, []);

  return (
    <>
      <AnimatePresence>{welcome && <Welcome />}</AnimatePresence>
    </>
  );
}

export default App;
