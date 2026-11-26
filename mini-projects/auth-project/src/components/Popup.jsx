import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase/firebase.js";

const Popup = ({ onClose }) => {
  const emailRef = useRef(null);
  const modalRef = useRef(null);

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function handleSubmission(e) {
    e.preventDefault();
    if (email.trim() === "" || password.trim() === "") {
      setError("Please fill in all fields.");
    } else if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
    } else if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
    } else if (isSignup && password !== confirmPassword) {
      setError("Passwords do not match.");
    } else {
      setError("");

      if (isSignup) {
        try {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            email.trim(),
            password,
          );

          console.log("Account created:", userCredential.user);
        } catch (error) {
          if (error.code === "auth/email-already-in-use") {
            setError("This email is already registered.");
          } else if (error.code === "auth/invalid-email") {
            setError("Please enter a valid email address.");
          } else if (error.code === "auth/weak-password") {
            setError("Your password is too weak.");
          } else {
            setError("Something went wrong. Please try again.");
          }
        }
      } else {
        try {
          // Login operation goes here
          const userCredential = await signInWithEmailAndPassword(
            auth,
            email.trim(),
            password,
          );

          console.log("Logged in successfully:", userCredential.user);
        } catch (error) {
          // Login error handling goes here
          if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/user-not-found" ||
            error.code === "auth/wrong-password"
          ) {
            setError("Incorrect email or password.");
          } else if (error.code === "auth/invalid-email") {
            setError("Please enter a valid email address.");
          } else {
            setError("Something went wrong. Please try again.");
          }
        }
      }
    }
  }

  useEffect(() => {
    emailRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      const focusableElements = modalRef.current.querySelectorAll(
        "button:not(:disabled):not([hidden]), input:not(:disabled):not([hidden]), a[href]:not([hidden]), select:not(:disabled):not([hidden]), textarea:not(:disabled):not([hidden])",
      );

      const firstElement = focusableElements[0];

      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (
        event.key === "Tab" &&
        !event.shiftKey &&
        activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
      if (
        event.key === "Tab" &&
        event.shiftKey &&
        activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      }
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex z-10 items-center justify-center w-full mx-auto bg-black/50 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="loginTitle"
        ref={modalRef}
        onClick={(event) => {
          event.stopPropagation();
        }}
        className="flex relative flex-col gap-10 p-8 md:p-12 items-start w-full max-w-4xl bg-amber-950 text-white justify-center rounded-md"
      >
        <button
          aria-label="Close login dialog"
          title="Close"
          onClick={onClose}
          className="bg-red-500 absolute right-10 top-8 px-4 py-2 cursor-pointer hover:bg-red-400 active:scale-95 rounded-md text-white font-semibold"
        >
          <X />
        </button>
        <div>
          <button
            className="bg-green-600 px-2 py-1 mb-4 rounded-md cursor-pointer hover:bg-green-900 active:scale-95"
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
            }}
          >
            {isSignup ? "Already have an account? Login" : "Create an account"}
          </button>
          <h2 className="text-4xl tracking-tight font-bold" id="loginTitle">
            {isSignup ? "Sign Up" : "Log In"}
          </h2>
          <p className="mt-4 text-sm tracking-wide text-gray-200">
            {isSignup
              ? "Create an account using your email and password."
              : "Enter your email and password to login to your account."}
          </p>
        </div>
        <form
          className="flex flex-col w-full max-w-xl"
          onSubmit={handleSubmission}
          noValidate
        >
          <label htmlFor="loginEmail">
            <input
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              type="email"
              name="email"
              ref={emailRef}
              id="loginEmail"
              className="border-b tracking-wide border-white w-full px-4 py-2"
              placeholder="Enter Your Email Address"
            />
          </label>

          <label htmlFor="loginPassword">
            <input
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              type="password"
              name="password"
              id="loginPassword"
              className="border-b tracking-wide border-white w-full px-4 py-2 mt-4"
              placeholder="Enter Your Password"
            />
          </label>
          {isSignup && (
            <label htmlFor="confirmPassword">
              <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                }}
                className="border-b tracking-wide border-white w-full px-4 py-2 mt-4"
                placeholder="Confirm Your Password"
              />
            </label>
          )}
          {error && (
            <p className="text-red-400 text-sm mt-2" role="alert">
              {error}
            </p>
          )}
          <button
            type="button"
            className="text-right mt-4 hover:text-blue-600 cursor-pointer hover:underline underline-offset-8"
          >
            Forgot Password?
          </button>
          <button
            type="submit"
            className="cursor-pointer text-left mt-4 bg-amber-300 hover:bg-amber-700 hover:text-white text-black/80 font-semibold tracking-wide rounded-md w-fit px-8 py-2"
          >
            {isSignup ? "Create Account" : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Popup;
