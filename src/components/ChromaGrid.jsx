import { useRef, useEffect } from "react";
import { gsap } from "gsap";

import carcar from "../assets/carcar.png";
import dante from "../assets/dante.png";
import richie from "../assets/richie.png";
import larry from "../assets/larry.png";
import roel from "../assets/roel.png";
import jude from "../assets/jude.png";

const ChromaGrid = ({
  items,
  className = "",
  radius = 300,
  damping = 0.45,
  fadeOut = 0.6,
  ease = "power3.out",
}) => {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  const demo = [
    {
      image: carcar,
      title: "Carcar",
      subtitle: "Hair Stylist",
      borderColor: "#4F46E5",
      gradient: "linear-gradient(145deg,#4F46E5,#000)",
      url:'https://www.facebook.com/racraed.raagas',
    },
    {
      image: dante,
      title: "Dante",
      subtitle: "Hair Stylist",
      borderColor: "#10B981",
      gradient: "linear-gradient(210deg,#10B981,#000)",
      url:'https://www.facebook.com/dante.saredaznal',

    },
    {
      image: richie,
      title: "Richie",
      subtitle: "Hair Stylist",
      borderColor: "#F59E0B",
      gradient: "linear-gradient(165deg,#F59E0B,#000)",
      url:'https://www.facebook.com/richie.pinaso.3'
    },
    {
      image: larry,
      title: "Larry",
      subtitle: "Senior Barber",
      borderColor: "#EF4444",
      gradient: "linear-gradient(165deg,#EF4444,#000)",
      url:'https://www.facebook.com/larry.seguemama',
    },
    {
      image: roel,
      title: "Roel",
      subtitle: "Barber",
      borderColor: "#06B6D4",
      gradient: "linear-gradient(165deg,#06B6D4,#000)",
      url:'https://www.facebook.com/roel.garcines.2025',
    },
    {
      image: jude,
      title: "Jude",
      subtitle: "Barber",
      borderColor: "#06B6D4",
      gradient: "linear-gradient(135deg,#06B6D4,#000)",
      url:'https://www.facebook.com/jude.emragela',
    },
  ];

  const data = items?.length ? items : demo;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    setX.current = gsap.quickSetter(el, "--x", "px");
    setY.current = gsap.quickSetter(el, "--y", "px");

    const { width, height } = el.getBoundingClientRect();

    pos.current = {
      x: width / 2,
      y: height / 2,
    };

    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x, y) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      overwrite: true,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
    });
  };

  const handleMove = (e) => {
    const r = rootRef.current.getBoundingClientRect();

    moveTo(e.clientX - r.left, e.clientY - r.top);

    gsap.to(fadeRef.current, {
      opacity: 0,
      duration: 0.25,
      overwrite: true,
    });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  const handleCardClick = (url) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`
    );
    e.currentTarget.style.setProperty(
      "--mouse-y",
      `${e.clientY - rect.top}px`
    );
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative w-full h-full flex flex-wrap justify-center gap-6 ${className}`}
      style={{
        "--r": `${radius}px`,
        "--x": "50%",
        "--y": "50%",
      }}
    >
      {data.map((c, i) => (
        <article
          key={i}
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(c.url)}
          className="group relative w-[320px] h-[500px] rounded-[20px] overflow-hidden border-2 border-transparent cursor-pointer flex flex-col"
          style={{
            background: c.gradient,
            "--card-border": c.borderColor,
            "--spotlight-color": "rgba(255,255,255,.3)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
            style={{
              background:
                "radial-gradient(circle at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 70%)",
            }}
          />

          <div className="relative z-10 p-[10px]">
            <img
              src={c.image}
              alt={c.title}
              loading="lazy"
              className="w-full h-[390px] object-cover rounded-[10px]"
            />
          </div>

          <footer className="relative z-10 h-[100px] px-4 py-3 text-white flex flex-col justify-center">
            <h3 className="text-3xl font-semibold">{c.title}</h3>
            <p className="text-base text-white/80">{c.subtitle}</p>
          </footer>
        </article>
      ))}

      <div
        className="absolute inset-0 pointer-events-none z-30"
        style={{
          backdropFilter: "grayscale(1) brightness(.78)",
          WebkitBackdropFilter: "grayscale(1) brightness(.78)",
          background: "rgba(0,0,0,.001)",
          maskImage:
            "radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,.10) 30%,rgba(0,0,0,.22)45%,rgba(0,0,0,.35)60%,rgba(0,0,0,.50)75%,rgba(0,0,0,.68)88%,white 100%)",
          WebkitMaskImage:
            "radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,.10) 30%,rgba(0,0,0,.22)45%,rgba(0,0,0,.35)60%,rgba(0,0,0,.50)75%,rgba(0,0,0,.68)88%,white 100%)",
        }}
      />

      <div
        ref={fadeRef}
        className="absolute inset-0 pointer-events-none z-40"
        style={{
          backdropFilter: "grayscale(1) brightness(.78)",
          WebkitBackdropFilter: "grayscale(1) brightness(.78)",
          background: "rgba(0,0,0,.001)",
          maskImage:
            "radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,.90)30%,rgba(255,255,255,.78)45%,rgba(255,255,255,.65)60%,rgba(255,255,255,.50)75%,rgba(255,255,255,.32)88%,transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,.90)30%,rgba(255,255,255,.78)45%,rgba(255,255,255,.65)60%,rgba(255,255,255,.50)75%,rgba(255,255,255,.32)88%,transparent 100%)",
          opacity: 1,
        }}
      />
    </div>
  );
};

export default ChromaGrid;