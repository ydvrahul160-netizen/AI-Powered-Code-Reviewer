// import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import NoteBook from "./pages/TempNoteBook";
import HowItWorks from "./pages/HowItWork";
import Features from "./pages/Features";
import PromptLibrary from "./pages/PromptLibrary";

import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useState, useEffect } from "react";
// import './App.css'

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/HowItWork" element={<HowItWorks />} />
            <Route path="/Features" element={<Features />} />
            <Route path="/TempNoteBook" element={<NoteBook />} />
            <Route path="/PromptLibrary" element={<PromptLibrary />} />
          </Routes>
        </BrowserRouter>
      </ThemeContext.Provider>
    </>
  );
}

export default App;
