import React from "react";

import { FaMoon, FaSun } from "react-icons/fa";

import { Link } from "react-router-dom";

// import { ThemeProvider } from "../context/ThemeContext";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

import { useState } from "react";

import { Import, Menu, X } from "lucide-react";
import HowItWorks from "../pages/HowItWork";
import Features from "../pages/Features";
import NoteBook from "../pages/TempNoteBook";
import PromptLibrary from "../pages/PromptLibrary";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  console.log(theme);

  return (
    <nav
      className="sticky top-0 left-0 w-full z-50
        bg-white/80 dark:bg-[#0b1120]/80
        backdrop-blur-xl
        border-b border-gray-300 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className=" w-10 h-11 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center text-xl">
            🤖
          </div>

          <div>
            <h1 className="text-xl font-bold text-black dark:text-white ">
              CodeReviewer
            </h1>

            <p className="text-xs text-black dark:text-gray-400">AI Powered</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-gray-300 font-medium">
          <li className="hover:text-cyan-400 transition cursor-pointer text-black dark:text-white">
            <Link to="/TempNoteBook">Notebook</Link>
          </li>

          <li className="hover:text-cyan-400 transition cursor-pointer text-black dark:text-white">
            <Link to="/Features">Features</Link>
          </li>

          <li className="hover:text-cyan-400 transition cursor-pointer text-black dark:text-white">
            <Link to="/HowItWork">How It Works</Link>
          </li>

          <li className="hover:text-cyan-400 transition cursor-pointer text-black dark:text-white">
            <Link to="/PromptLibrary">PromptLibrary</Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="text-2xl text-black dark:text-white transition-colors duration-300"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* Mobile Icon */}
        <div className="lg:hidden">
          <button
            onClick={toggleTheme}
            className="text-2xl text-black dark:text-white transition-colors duration-300"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <button
          className="md:hidden text-black dark:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="md:hidden   border-t border-white/10     bg-white/80 dark:bg-[#0b1120]/80
           backdrop-blur-xl"
        >
          <ul className="flex flex-col items-center gap-6 py-8      text-black dark:text-white">
            <li>
              <Link to="/TempNoteBook">Notebook</Link>
            </li>
            <li>
              <Link to="/TempNoteBook">Features</Link>
            </li>
            <li>
              <Link to="/TempNoteBook">HowItWork</Link>
            </li>
            <li>
              <Link to="/PromptLibrary">PromptLibrary</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
