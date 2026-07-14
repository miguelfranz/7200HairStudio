import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/barber1.png";
import sideImg from "../assets/barber2.png";
import logo from "../assets/7200.png";

const HeroSection = () => {
    return (
        <section className="relative h-screen overflow-hidden bg-black">
            {/* Left Background */}
            <div className="absolute inset-y-0 left-0 w-full lg:w-[50%]">
                <img
                    src={heroImg}
                    alt=""
                    className="h-full w-full object-cover"
                />
            </div>

            {/* Right Black Panel */}
            <div className="absolute inset-y-0 right-0 hidden lg:block w-[40%] bg-black" />

            {/* Navigation */}
            <header className="absolute top-0 left-0 z-30 flex w-full items-center justify-between px-8 lg:px-14 py-8">
                {/* Logo */}
                <motion.img
                    src={logo}
                    alt="7200"
                    className="w-35 object-contain"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                />

                {/* Menu */}
                <motion.nav
                    className="hidden lg:flex items-center gap-14 text-white"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <a href="#about" className="hover:text-gray-300 transition">
                        About
                    </a>

                    <a href="#services" className="hover:text-gray-300 transition">
                        Services
                    </a>

                    <a href="#staff" className="hover:text-gray-300 transition">
                        Staffs
                    </a>

                    <button className="rounded-full bg-white px-8 py-3 text-black font-medium hover:bg-gray-400 transition">
                        Book Now
                    </button>
                </motion.nav>
            </header>

            {/* Right Image */}
            <div className="absolute right-[11%] top-1/2 hidden lg:block -translate-y-1/2 z-20">
                <img
                    src={sideImg}
                    alt=""
                    className="w-[420px] h-[520px] object-cover"
                />
            </div>

            {/* Hero Text */}
            <div className="absolute inset-0 z-20 flex items-center justify-center overflow-visible">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.5,
                        duration: 2,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative overflow-visible py-20"
                >
                    <h1
                        style={{ fontFamily: "MyFont" }}
                        className="
                text-white
                italic
                leading-[1.3]
                text-[8rem]
                sm:text-[10rem]
                md:text-[12rem]
                lg:text-[14rem]
                xl:text-[16rem]
                2xl:text-[17rem]
                drop-shadow-2xl
                whitespace-nowrap
            "
                    >
                        Where Style
                    </h1>

                    <motion.h2
                        initial={{
                            opacity: 0,
                            x: -40,
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            delay: 0.8,
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ fontFamily: "MyFont2" }}
                        className="
                absolute
                left-2
                bottom-30
                text-white
                uppercase
                tracking-[0.18em]
                text-xl
                lg:text-3xl
                xl:text-4xl
                whitespace-nowrap
            "
                    >
                        Meets Precision
                    </motion.h2>

                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;