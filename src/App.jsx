import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import About from "./components/About";
import HeroSection from "./components/HeroSection";
import Services from "./components/Services";
import Story from "./components/Story";
import Works from "./components/Works";
import Staffs from "./components/Staffs";
import Footer from "./components/Footer";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 0,
    });
  }, []);

  return (
    <>
      <div className="relative min-h-screen overflow-hidden bg-black">
        <HeroSection />
      </div>

      <About />
      <Services />
      <Story />
      <Works />
      <Staffs />
      <Footer />
    </>
  );
};

export default App;