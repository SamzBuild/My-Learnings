import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCSE0s7p4F_ceJjykJd4mlmKOAQFsCUsyw",
  authDomain: "react-auth-project-8ab01.firebaseapp.com",
  projectId: "react-auth-project-8ab01",
  storageBucket: "react-auth-project-8ab01.firebasestorage.app",
  messagingSenderId: "827943789575",
  appId: "1:827943789575:web:b0729695172a20552236a2",
  measurementId: "G-W4KRCGGLVN"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };