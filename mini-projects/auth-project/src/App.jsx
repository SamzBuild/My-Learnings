import { useState, useRef, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Popup from "./components/Popup";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase/firebase.js";

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const loginButtonRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !isOpen) {
      loginButtonRef.current?.focus();
    }

    wasOpen.current = isOpen;
  }, [isOpen]);
  {
    /* First effect: Focus restoration. */
  }
  {
    /* Second effect: Background scroll locking. */
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  {
    /* Third effect: Auths. */
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  console.log("Current user:", user);
  console.log("Loading:", loading);

  async function handleLogout() {
    try {
      await signOut(auth);
      console.log("User logged out successfully.");
    } catch (error) {
      console.error("Logout error:", error.code);
    }
    
  }

  return (
    <div className="relative">
      <div inert={isOpen}>
        <Navbar
          onLoginClick={() => setIsOpen(true)}
          loginButtonRef={loginButtonRef}
          user={user}
          loading={loading}
          onLogout={handleLogout}
        />
        <Hero />
      </div>
      {isOpen && <Popup onClose={() => setIsOpen(false)} />}
    </div>
  );
};

export default App;
