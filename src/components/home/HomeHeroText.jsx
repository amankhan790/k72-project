import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] mt-72 lg:mt-0 pt-5 text-center">
      <div className="lg:text-[8vw] text-[12vw] uppercase flex items-center justify-center lg:leading-[9.5vw] leading-[10vw]">
        The spark for
      </div>
      <div className="lg:text-[8vw] text-[12vw] flex items-center justify-center uppercase lg:leading-[9.5vw] leading-[10vw]">
        all
        <div className="h-[7vw] w-[16vw] rounded-full overflow-hidden -mt-3">
          <Video />
        </div>{" "}
        things
      </div>
      <div className="lg:text-[8vw] text-[12vw] uppercase flex items-center justify-center lg:leading-[9.5vw] leading-[10vw]">creative</div>
    </div>
  );
};

export default HomeHeroText;
