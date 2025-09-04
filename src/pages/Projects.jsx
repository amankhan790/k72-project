import React from "react";
import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/projects/ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Projects = () => {
  const projects = [
    {
      image1:
        "../../public/images/project-image1.jpg",
      image2:
        "../../public/images/project-image2.jpg",
    },
    {
      image1:
        "../../public/images/project-image3.jpg",
      image2:
        "../../public/images/project-image4.jpg",
    },
    {
      image1:
        "../../public/images/project-image5.jpg",
      image2:
        "../../public/images/project-image6.jpg",
    },
    {
      image1:
        "../../public/images/project-image7.jpg",
      image2:
        "../../public/images/project-image8.jpg",
    },
  ];

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from(".hero", {
      height: "100px",
      stagger:{
        amount:0.4,
      },
      scrollTrigger: {
        trigger: ".zero",
        start: "top 100%",
        end: "top -100%",
        scrub:true
      },
    });
  });
  return (
    <div className="lg:p-4 p-2 mb-[100vh]">
      <div className="pt-[45vh]">
        <h2 className="font-[font2] lg:text-[9.5vw] text-5xl uppercase">Projects</h2>
      </div>
      <div className="-lg:mt-20 zero">
        {projects.map(function (elem, index) {
          return (
            <div className="hero w-full lg:h-[800px] flex lg:flex-row flex-col mb-4 lg:gap-4 gap-2" key={index}>
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
