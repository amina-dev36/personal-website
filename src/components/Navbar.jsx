import React, { useEffect, useState } from "react";
import mobileTapIcon from "../assets/app.png"
import { UserRound, Wrench, HandPlatter, PhoneOutgoing, X } from "lucide-react";

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleMobileTap = () => {
    setIsMobile(!isMobile);
  }

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 sm:flex items-center justify-center gap-8 py-6 backdrop-blur-md hidden">
        <div className="flex items-center space-x-6 text-lg font-semibold dark:text-lightmode">
          <a
            href="#about"
            className="relative group transition-colors duration-300"
          >
            ABOUT{" "}
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gray-800 dark:bg-lightmode transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
          </a>
          <a
            href="#projects"
            className="relative group transition-colors duration-300"
          >
            PROJECTS{" "}
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gray-800 dark:bg-lightmode transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
          </a>
          <a
            href="#services"
            className="relative group transition-colors duration-300"
          >
            SERVICES{" "}
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gray-800 dark:bg-lightmode transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
          </a>
          <a
            href="#contact"
            className="relative group transition-colors duration-300"
          >
            CONTACT{" "}
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gray-800 dark:bg-lightmode transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
          </a>
        </div>

        {/* Dark mode toggle */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="relative w-12 h-6 rounded-full outline-1 dark:outline-lightmode transition-colors duration-500 ease-in-out"
            aria-label="Toggle theme"
          >
            <div
              className={`absolute left-0.5 top-0.5 w-5 h-5 rounded-full bg-darkmode dark:bg-lightmode transition-transform duration-500 ease-in-out ${
                isDarkMode ? "translate-x-6" : "translate-x-0"
              }`}
            >
              {" "}
            </div>
          </button>
        </div>
      </nav> 
      { /* Mobile taps */}
      {isMobile && (
          <div className="grid grid-cols-3 gap-5 fixed bottom-0 bg-white dark:bg-gray-800 dark:text-lightmode p-5 z-50 sm:hidden w-[300px] m-2 rounded-xl">
            <a href="#about" className="flex flex-col justify-center hover:underline">
              <UserRound className="w-6 h-6" />
              <span>About</span>
            </a>
            <a href="#projects" className="flex flex-col justify-center hover:underline">
              <Wrench className="w-6 h-6" />
              <span>Projects</span>
            </a>
            <a href="#services" className="flex flex-col justify-center hover:underline">
              <HandPlatter className="w-6 h-6" />
              <span>Services</span>
            </a>
            <a href="#contact" className="flex flex-col justify-center hover:underline">
              <PhoneOutgoing className="w-6 h-6" />
              <span>Contact</span>
            </a>
            <div onClick={toggleMobileTap} className="flex flex-col justify-center">
              <X className="w-6 h-6 cursor-pointer" />
            </div>
          </div>
        )}
      <nav className="fixed bottom-0 right-0 z-50 flex gap-2 sm:hidden p-5">
        
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="relative w-18 h-9 rounded-full outline-1 dark:outline-lightmode transition-colors duration-500 ease-in-out"
            aria-label="Toggle theme"
          >
            <div
              className={`absolute left-0.5 top-0.5 w-8 h-8 rounded-full bg-darkmode dark:bg-lightmode transition-transform duration-500 ease-in-out ${
                isDarkMode ? "translate-x-9" : "translate-x-0"
              }`}
            >
              {" "}
            </div>
          </button>
        </div>
        <div>
          <img onClick={toggleMobileTap} src={mobileTapIcon} alt="mobile tap icon" className="w-15 h-15 dark:bg-lightmode dark:rounded-xl cursor-pointer" />
        </div>
        
      </nav>
    </>
  );
};

export default Navbar;
