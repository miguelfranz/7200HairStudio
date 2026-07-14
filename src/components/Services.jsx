import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const services = {
  men: {
    haircut: [
      "Men's Haircut Stylist",
      "Barber",
      "Shave",
      "Eyebrow Threading",
    ],
    color: [
      "Loreal",
      "Regular",
      "Full Head Bleach + Haircut",
      "Highlight + Haircut",
    ],
    spa: [
      "Loreal W/ Vial",
      "Full Set",
    ],
  },

  women: {
    haircut: [
      "Women's Haircut",
      "Layered Cut",
      "Bob Cut",
      "Bangs",
    ],
    color: [
      "Balayage",
      "Ombre",
      "Full Hair Color",
      "Highlights",
    ],
    spa: [
      "Keratin Treatment",
      "Hair Rebond",
      "Hair Spa",
      "Brazilian Blowout",
    ],
  },

  nail: {
    nail: [
      "Classic Manicure",
      "Classic Pedicure",
      "Gel Polish",
      "Foot Spa",
      "Hand Spa",
      "Foot Massage",
    ],
  },
};

const Services = () => {
  const [category, setCategory] = useState("men");
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <section
      id="services"
      className="bg-black text-white py-28"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="flex items-center justify-center gap-6 mb-20">
          <div className="w-20 h-px bg-gray-500"></div>

          <p
            style={{ fontFamily: "MyFont2" }}
            className="uppercase tracking-[0.2em] text-lg"
          >
            Our Services
          </p>

          <div className="w-20 h-px bg-gray-500"></div>
        </div>

        {/* Dropdown */}
        <div
          className="mb-24"
          ref={dropdownRef}
        >
          <div className="relative inline-block">

            <button
              onClick={() => setOpen(!open)}
              style={{ fontFamily: "MyFont2" }}
              className="flex items-center justify-between w-52 border border-gray-500 px-5 py-3 uppercase text-2xl hover:border-[#8B5E3C] transition"
            >
              {category === "men"
                ? "Mens"
                : category === "women"
                ? "Womens"
                : "Nail & Foot"}

              <ChevronDown
                size={20}
                className={`transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="absolute left-0 mt-2 w-52 bg-[#111] border border-gray-700 shadow-xl z-50">

                <button
                  onClick={() => {
                    setCategory("men");
                    setOpen(false);
                  }}
                  className="w-full text-left px-5 py-3 hover:bg-[#8B5E3C]"
                >
                  Mens
                </button>

                <button
                  onClick={() => {
                    setCategory("women");
                    setOpen(false);
                  }}
                  className="w-full text-left px-5 py-3 hover:bg-[#8B5E3C]"
                >
                  Womens
                </button>

                <button
                  onClick={() => {
                    setCategory("nail");
                    setOpen(false);
                  }}
                  className="w-full text-left px-5 py-3 hover:bg-[#8B5E3C]"
                >
                  Nail & Foot
                </button>

              </div>
            )}
          </div>
        </div>

        {/* MEN & WOMEN */}
        {category !== "nail" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

            {/* Haircut */}
            <div className="flex flex-col items-center">
              <h2 className="text-[#8B5E3C] text-5xl font-bold uppercase mb-10 text-center">
                Haircut
              </h2>

              <ul
                style={{ fontFamily: "MyFont2" }}
                className="space-y-8 text-3xl text-center"
              >
                {services[category].haircut.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Hair Color */}
            <div className="flex flex-col items-center">
              <h2 className="text-[#8B5E3C] text-5xl font-bold uppercase mb-10 text-center">
                Hair Color
              </h2>

              <ul
                style={{ fontFamily: "MyFont2" }}
                className="space-y-8 text-3xl text-center"
              >
                {services[category].color.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Hair Spa */}
            <div className="flex flex-col items-center">
              <h2 className="text-[#8B5E3C] text-5xl font-bold uppercase mb-10 text-center">
                Hair Spa
              </h2>

              <ul
                style={{ fontFamily: "MyFont2" }}
                className="space-y-8 text-3xl text-center"
              >
                {services[category].spa.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

          </div>
        ) : (
          /* Nail & Foot */
          <div className="flex justify-center">
            <div className="flex flex-col items-center">

              <h2 className="text-[#8B5E3C] text-5xl font-bold uppercase mb-10 text-center">
                Nail & Foot
              </h2>

              <ul
                style={{ fontFamily: "MyFont2" }}
                className="space-y-8 text-3xl text-center"
              >
                {services.nail.nail.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Services;