import React from "react";
import CircularGallery from "../components/CircularGallery";

const Works = () => {
  return (
    <section
      id="works"
      className="bg-black text-white py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="flex-1 max-w-24 h-px bg-gray-600" />

          <h2
            style={{ fontFamily: "MyFont2" }}
            className="uppercase tracking-[0.25em] text-lg md:text-xl whitespace-nowrap"
          >
            Our Works
          </h2>

          <div className="flex-1 max-w-24 h-px bg-gray-600" />
        </div>

        {/* Gallery */}
        <div className="relative w-full h-[700px]">
          <CircularGallery
            bend={1}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.05}
            fontUrl=""
            font="bold 30px Orbitron"
            scrollSpeed={2}
          />
        </div>
      </div>
    </section>
  );
};

export default Works;