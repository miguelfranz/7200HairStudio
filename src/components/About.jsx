import React from "react";
import aboutImg from "../assets/vision.png";

const About = () => {
    return (
        <section id="about" className="bg-[#f7f5f2] pt-24">

            {/* Vision */}
            <div
                className="mx-auto max-w-7xl px-6 lg:px-12"
                data-aos="fade-up"
                data-aos-duration="1000"
            >
                <div className="max-w-5xl mx-auto">
                    <p className="text-[#8B5E3C] text-lg uppercase tracking-wider mb-5">
                        Our Vision
                    </p>

                    <h2
                        className="
                            text-[#111]
                            font-light
                            leading-[1.2]
                            text-2xl
                            md:text-3xl
                            lg:text-3xl
                        "
                    >
                        To be the trusted destination for premium grooming and salon
                        services, inspiring confidence through exceptional craftsmanship,
                        personalized care, and a commitment to style and excellence.
                        We strive to create a welcoming environment where every client
                        feels valued, leaves looking their best, and enjoys an experience
                        that exceeds expectations with every visit.
                    </h2>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-24 grid grid-cols-1 lg:grid-cols-[50%_50%] items-center">

                {/* Image */}
                <img
                    src={aboutImg}
                    alt="7200 Hair Studio"
                    className="w-full h-[620px] object-cover"
                    data-aos="fade-right"
                    data-aos-duration="1200"
                />

                {/* Text */}
                <div
                    className="px-10 lg:px-20"
                    data-aos="fade-left"
                    data-aos-duration="1200"
                >
                    <p className="text-[#8B5E3C] text-lg uppercase tracking-wider mb-5">
                        Our Flagship Location
                    </p>

                    <p
                        className="
                            text-[#111]
                            text-xl
                            md:text-2xl
                            leading-[1.45]
                            font-light
                        "
                    >
                        Proudly located in Ozamiz City, Misamis Occidental (7200),
                        7200 Hair Studio Salon &amp; Barber is dedicated to delivering
                        premium grooming and salon services in a space built for
                        comfort, confidence, and timeless style.
                    </p>
                </div>
            </div>

            {/* Black Footer Block */}
            <div
                className="mt-0 h-1 bg-black"
            />
        </section>
    );
};

export default About;