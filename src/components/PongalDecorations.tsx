import pongalPot from "@/assets/pongal-pot.png";
import pongalCow from "@/assets/pongal-cow.png";

const PongalDecorations = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none flex justify-between items-end px-4">
      {/* Pongal Pot - Left Side */}
      <div className="animate-bounce-slow">
        <img
          src={pongalPot}
          alt="Pongal Pot"
          className="w-28 sm:w-36 md:w-44 lg:w-56 h-auto drop-shadow-lg"
        />
      </div>

      {/* Pongal Cow - Right Side */}
      <div className="animate-gentle-sway">
        <img
          src={pongalCow}
          alt="Pongal Cow"
          className="w-28 sm:w-36 md:w-44 lg:w-56 h-auto drop-shadow-lg"
        />
      </div>
    </div>
  );
};

export default PongalDecorations;
