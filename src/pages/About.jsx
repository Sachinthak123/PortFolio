import React from "react";
import MyAcademic from "../components/MyAcademic";
import Aboutme from "../components/Aboutme";
import Skill from "../components/Skill";

const About = () => {
 
 
  return (
    <div className="bg-slate-300 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* About Section */}
         <Aboutme />

        {/* Academics Section */}
        <MyAcademic/>

        {/* Skills Section */}
        
        <Skill />
      </div>
    </div>
  );

};

export default About;
