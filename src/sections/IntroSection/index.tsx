import { IntroVideo } from "@/sections/IntroSection/components/IntroVideo";
import { IntroText } from "@/sections/IntroSection/components/IntroText";
import { ImageGrid } from "@/sections/ImageGrid";
export const IntroSection = () => {
  return (
    <section className="relative self-start caret-transparent col-end-2 col-start-1 row-end-2 row-start-1 justify-self-start min-h-[auto] pointer-events-auto w-full md:w-[calc(100%_-_160px)] bg-[position:0px_0px] mt-0 mb-0 mx-auto left-0">
      <div className="relative caret-transparent flex flex-col min-h-[auto] w-full bg-[position:0px_0px] mx-auto">
        {/* Video */}
        <IntroVideo />
        {/* Logo image */}
        <div className="w-full bg-black flex justify-center">
          <img
            src="https://c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774128956045-0.jpeg"
            alt="Crossroads Soul Revival"
            className="w-full max-w-[720px] h-auto"
          />
        </div>
        {/* Welcome text directly under logo */}
        <div className="w-full bg-black">
          <IntroText />
        </div>
        {/* Album covers directly under welcome text */}
        <div className="w-full bg-black">
          <ImageGrid />
        </div>
      </div>
    </section>
  );
};
