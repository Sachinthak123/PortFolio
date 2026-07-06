import React from 'react'

const Skill = () => {

   const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React JS",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Responsive Design",
];
  return (
    <section>
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-800 mb-12">
            Skills
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="
                  px-5 py-3
                  bg-white
                  rounded-full
                  shadow-md
                  text-slate-700
                  font-medium
                  hover:bg-blue-600
                  hover:text-white
                  hover:scale-105
                  transition
                  duration-300
                  cursor-pointer
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
  )
}

export default Skill
