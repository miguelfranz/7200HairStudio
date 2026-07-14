import React from "react";
import storyImg from "../assets/story.png";

const Story = () => {
  return (
    <section className="bg-[#f8f7f4]">
      <div className="grid lg:grid-cols-2">

     
        <div
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <img
            src={storyImg}
            alt="7200 Hair Studio"
            className="w-full h-[600px] object-cover"
          />
        </div>

     
        <div
          className="flex items-center"
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          <div className="max-w-xl mx-auto px-10 lg:px-16">

         
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-px bg-gray-400"></div>

              <p
                style={{ fontFamily: "MyFont2" }}
                className="uppercase text-sm tracking-wider text-gray-400"
              >
                Our Story
              </p>

              <div className="w-10 h-px bg-gray-400"></div>
            </div>

        
            <h2
                style={{ fontFamily: "MyFont3"}}
              className="
                text-black
                font-black
                leading-[1]
                text-1xl
                lg:text-3xl
                mb-10
              "
            >
              Born in Ozamiz.
              <br />
              Built on Passion.
            </h2>

            <p
              style={{ fontFamily: "MyFont2" }}
              className="
                text-gray-900
                text-xl
                leading-[1]
                mb-14
              "
            >
              Since our beginning, 7200 Hair Studio Salon &amp; Barber has been
              dedicated to helping people look and feel their best. Built on
              precision, creativity, and genuine care, we've earned the trust
              of our community by delivering quality barbering and salon
              services—one exceptional experience at a time.
            </p>

           
            <button
              className="
                group
                w-full
                border
                border-black
                py-6
                px-8
                flex
                items-center
                justify-between
                text-xl
                font-semibold
                hover:bg-black
                hover:text-white
                transition-all
                duration-300
              "
            >
              <span>BOOK NOW</span>

              <span
                className="
                  text-3xl
                  transition-transform
                  duration-300
                  group-hover:translate-x-2
                "
              >
                →
              </span>
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;