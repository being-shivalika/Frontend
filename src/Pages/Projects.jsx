import BlurText from "../compontents/BlurText";
import CircularGallery from "../compontents/CircularGallery";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};

const Projects = () => {
  return (
    <>
      <div>
        <h2 className="text-4xl font-bold  text-center">
          <BlurText
            text=" Some of the key highlights of my work"
            delay={200}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-3xl mb-6 md:text-5xl sm:text-4xl font-bold text-white font-almendra-sc-regular "
          />
        </h2>
        <div
          style={{ height: "600px", position: "relative" }}
          className="mt-25 w-full"
        >
          <CircularGallery
            bend={1}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.05}
            // Optionally load a custom font for the labels.
            // Accepts a stylesheet URL (e.g. Google Fonts) or a direct font file.
            fontUrl=""
            font="bold 30px Orbitron"
            scrollSpeed={2}
          />
        </div>
      </div>
    </>
  );
};

export default Projects;
