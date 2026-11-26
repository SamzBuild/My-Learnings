import { Menu } from "lucide-react";
import React, { useState } from "react";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  return (
    <header className="bg-background fixed z-50 flex w-full justify-between px-4 py-2 md:px-12 md:py-4">
      {/* Logo */}
      <div className="text-primary text-3xl">
        <a href="#home">
          Framer<span className="text-accent">®</span>
        </a>
      </div>

      {/*Desktop*/}
      <nav className="text-accent hidden list-none gap-20 text-xl lg:flex">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#portfolio">Portfolio</a>
      </nav>

      <a href="#contact" className="hidden lg:block">
        <button className="bg-accent border-accent cursor-pointer rounded-md border-2 px-4 py-1 text-lg font-semibold transition-transform duration-200 hover:scale-105 active:scale-95">
          Book A Call
        </button>
      </a>

      {/*Mobile*/}
      <button
        className="text-primary lg:hidden"
        onClick={() => {
          setMenu(false);
        }}
        aria-label="Toggle navigation"
        aria-expanded={menu}
      >
        <Menu size={40} />
      </button>
      {menu && (
        <div className="bg-background absolute top-12 left-0 flex h-screen w-full flex-col gap-12 py-24 pl-6 text-6xl">
          <a
            href="#home"
            className="text-accent"
            onClick={() => {
              setMenu(false);
            }}
          >
            Home
          </a>
          <a
            href="#about"
            className="text-accent"
            onClick={() => {
              setMenu(false);
            }}
          >
            About
          </a>
          <a
            href="#services"
            className="text-accent"
            onClick={() => {
              setMenu(false);
            }}
          >
            Services
          </a>
          <a
            href="#portfolio"
            className="text-accent"
            onClick={() => {
              setMenu(false);
            }}
          >
            Portfolio
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
