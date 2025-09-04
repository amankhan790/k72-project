import React from "react";

const ProjectCard = (props) => {
  return (
    <>
      <div className="lg:w-1/2 w-full group relative h-full transition-all hover:rounded-[50px] overflow-hidden">
        <img className="w-full h-full object-cover" src={props.image1} alt="" />
        <div className="opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/10">
          <h2 className="uppercase lg:text-6xl font-[font1] border-4 pt-4 px-10 text-white rounded-full">
            view project
          </h2>
        </div>
      </div>
      <div className="lg:w-1/2 w-full group relative h-full transition-all hover:rounded-[50px] overflow-hidden">
        <img className="w-full h-full object-cover" src={props.image2} alt="" />
        <div className="opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/10">
          <h2 className="uppercase lg:text-6xl font-[font1] border-4 pt-4 px-10 text-white rounded-full">
            view project
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
