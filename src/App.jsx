import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";

const App = () => {
  return (
    <div className=" min-h-screen bg-lightmode dark:bg-darkmode">
      <div className="">
        <Navbar />
      </div>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Contact />
    </div>
  );
};

export default App;
