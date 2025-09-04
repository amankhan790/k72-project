import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font1] flex items-center justify-center gap-2 ">
      <p className="absolute lg:w-[18vw] w-64 lg:right-2 right-0 lg:bottom-32 bottom-25 lg:text-lg text-xs lg:leading-[1.5vw] leading-tight font-[font2]">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;K72 is an
        agency that builds brands from every angle. Today, tomorrow and years
        from now. We think the best sparks fly when comfort zones get left
        behind and friction infuses our strategies, brands and communications
        with real feeling. We’re transparent, honest and say what we mean, and
        when we believe in something, we’re all in.
      </p>
      <div className="lg:border-3 border-2 hover:border-[#9ea881] hover:text-[#D3FD50] lg:h-34 flex items-center lg:px-8 px-4 pt-1 rounded-full border-white uppercase">
        <Link className="text-[4vw] lg:mt-2" to="/projects">
          Projects
        </Link>
      </div>
      <div className="lg:border-3 border-2 hover:border-[#d3fd50] hover:text-[#d3fd50] lg:h-34 flex items-center lg:px-8 px-4 pt-1 rounded-full border-white uppercase">
        <Link className="text-[4vw] lg:mt-2" to="/aggence">
          Aggence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
