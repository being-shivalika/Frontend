import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Content from "./Content";
import Projects from "./Pages/Projects";

gsap.registerPlugin(ScrollTrigger);

const ContentMain = () => {
  const container = useRef();
  const heroRef = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=500",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(".letter", {
        y: (i, target) => (target.closest("#h1") ? -500 : 500),
        opacity: 0,
        stagger: 0.02,
        ease: "power2.inOut",
      });

      tl.to(
        container.current,
        {
          backgroundColor: "#8B0000",
          duration: 0.5,
        },
        "-=0.4",
      );
    },
    { scope: container },
  );

  const renderLetters = (text, isH2 = false) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`letter inline-block ${
          isH2 ? "bg-[#ffffff] bg-bottom" : "bg-[#ffffff]"
        } bg-clip-text text-transparent`}
        style={{ backgroundAttachment: "fixed" }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div ref={container} className="bg-black min-h-screen overflow-x-hidden">
      <section
        ref={heroRef}
        className=" h-screen w-full  flex flex-col justify-center items-center"
      >
        {/* 
       'leading-[0.8]' removes the font's internal vertical whitespace.
       Responsive text sizes: 
       Mobile: text-7xl (~72px) 
       Desktop: text-[200px] up to [250px]
    */}
        <div
          id="box"
          className="anton-regular text-center leading-[0.4] tracking-tighter uppercase"
        >
          <h1
            id="h1"
            className="text-7xl md:text-[150px] lg:text-[250px] gap-2"
          >
            {renderLetters("SHIVALIKA")}
          </h1>

          <h2 id="h2" className="text-6xl md:text-[130px] lg:text-[220px]">
            {renderLetters("MEHRA", true)}
          </h2>
          <p className="text-sm md:text-lg sm:text-lg text-gray-400 mt-2 tracking-wide">
            {renderLetters("Creating Digital Experiences")}
          </p>
        </div>
      </section>

      <div className="h-screen flex items-center justify-center relative z-4 text-white text-4xl md:text-6xl font-bold italic">
        <Content />
      </div>
      <div className=" mt-25 flex items-center justify-center relative z-4 text-white text-4xl md:text-6xl font-bold italic">
        <Projects />
      </div>
    </div>
  );
};

export default ContentMain;
