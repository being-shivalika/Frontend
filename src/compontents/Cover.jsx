import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

const Cover = () => {
  const container = useRef();

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({
        scrollTrigger: {
          opacity: 0,
          trigger: "#box",
          start: "top top",
          end: "+=600",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          markers: true,
        },
      });

      // 1. Letters fly apart (H1 up, H2 down)
      tl.fromTo(
        ".letter",
        { y: 0, opacity: 1 },
        {
          y: (i, target) => (target.closest("#h1") ? -400 : 400),
          opacity: 0,
          stagger: 0.02,
          ease: "power2.in",
        },
      );

      // 2. Change background to red AFTER the letters are gone
      tl.to(container.current, {
        backgroundColor: "#8B0000", // Red color
        duration: 0.005,
        ease: "none",
      });
    },
    { scope: container },
  );

  const renderLetters = (text, isH2 = false) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`letter inline-block ${
          isH2
            ? "bg-[url('bgHero.png')] bg-bottom bg-clip-text text-transparent"
            : "bg-[url('bgHero.png')] bg-clip-text text-transparent"
        }`}
        style={{ backgroundAttachment: "fixed" }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div
      ref={container}
      className="bg-black transition-colors duration-500 overflow-x-hidden text-center"
    >
      {" "}
      <div
        id="box"
        className="text-center flex flex-col justify-center gap-0.5 items-center p-0 h-screen"
      >
        <div className="anton-regular leading-none tracking-wide text-center m-0">
          <h1 id="h1">{renderLetters("SHIVALIKA")}</h1>
          <h2 id="h2">{renderLetters("MEHRA", true)}</h2>
        </div>
      </div>
      {/* New Component Section */}
      <div className="h-screen flex items-center justify-center relative z-0">
        <h2 className="text-white text-6xl font-bold italic">NEW CONTENT</h2>
      </div>
    </div>
  );
};

export default Cover;
