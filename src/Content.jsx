import BlurText from "./compontents/BlurText";
import TitledCard from "./compontents/TitledCard";
import AnimatedContent from "./compontents/AnimatedContent";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};

const Content = () => {
  return (
    <>
      <div className="h-screen flex flex-col md:flex-row sm:flex-row items-center align-middle p-10 justify-center relative gap-5 z-10">
        <div
          id="d2"
          className="font-bold text-left w-125 align-self-start ml-20"
        >
          <TitledCard
            imageSrc="/hero.jpeg"
            altText="Shivalika Mehra - Frontend Developer"
            captionText="Shivalika Mehra"
            containerHeight="450px"
            containerWidth="450px"
            imageHeight="400px"
            imageWidth="400px"
            rotateAmplitude={12}
            scaleOnHover={1.05}
            showMobileWarning={false}
            showTooltip
            displayOverlayContent
          />
        </div>
        <div
          id="d1"
          className="font-bold text-left w-1/2 align-self-start mr-25 ml-10"
        >
          <h1 className="text-3xl md:text-4xl">
            <BlurText
              text="Hi, I am Shivalika Mehra"
              delay={200}
              animateBy="words"
              direction="top"
              onAnimationComplete={handleAnimationComplete}
              className="text-3xl mb-6 md:text-5xl sm:text-4xl font-bold text-white font-almendra-sc-regular "
            />
          </h1>
          <AnimatedContent
            distance={100}
            direction="vertical"
            reverse={false}
            duration={0.8}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
            delay={0}
          >
            <div>
              <p className="text-sm md:text-xl mt-4 text-white font-normal ">
                I am frontend-focused developer who enjoy building things for
                the web. From landing pages and dashboards to full web
                applications, I focus on creating experiences that feel simple,
                intuitive, and enjoyable for users. My goal is to take an idea,
                understand the people it's being built for, and turn it into a
                product that is both useful and memorable.
              </p>
              <button className="mt-6 px-4 py-3 text-white rounded-xl border text-lg border-white hover:border-2 hover:border-black hover:bg-white hover:text-black transition-colors duration-300 hover:scale-105">
                View My Work <i class="fa-solid fa-arrow-right-long"></i>
              </button>
              <button className="mt-6 ml-6 px-4 py-3 text-black bg-white/65 rounded-xl border-2 text-lg border-black  hover:bg-white  hover:font-bold transition-colors duration-300 hover:scale-105">
                Get in Touch <i class="fa-solid fa-arrow-right-long"></i>
              </button>
            </div>
          </AnimatedContent>
        </div>
      </div>{" "}
    </>
  );
};

export default Content;
