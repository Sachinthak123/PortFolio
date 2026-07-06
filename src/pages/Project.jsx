import React from "react";


const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    description:
      "A responsive e-commerce application built with React, Redux Toolkit, Tailwind CSS, and DummyJSON API. Features include cart management, search, filtering, and responsive UI.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
    technologies: ["React", "Redux", "Tailwind", "API"],
    github: "https://github.com/Sachinthak123/ecommerce",
    live: "https://your-live-link.com",
  },

  {
    id: 2,
    title: "Todo App",
    description:
      "A clean and responsive Todo application using React and Redux Toolkit with CRUD functionality and persistent state.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800",
    technologies: ["React", "Redux", "CSS"],
    github: "https://github.com/Sachinthak123/todo",
    live: "https://your-live-link.com",
  },

  {
    id: 3,
    title: "Weather App",
    description:
      "Weather forecasting application using OpenWeather API with current weather, search functionality, and responsive design.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800",
    technologies: ["React", "API", "Tailwind"],
    github: "https://github.com/Sachinthak123/weather",
    live: "https://your-live-link.com",
  },

  {
    id: 4,
    title: "Portfolio Website",
    description:
      "Personal portfolio showcasing skills, projects, resume, and contact form with beautiful animations.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
    technologies: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/Sachinthak123/portfolio",
    live: "https://your-live-link.com",
  },
];

const Project = () => {
  return (
    <section className="min-h-screen bg-gray-950 text-white py-20 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects that demonstrate my
            frontend development skills using React, Redux Toolkit,
            Tailwind CSS, APIs, and modern web technologies.
          </p>
        </div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2 transition duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">

                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-6">
                  {project.description}
                </p>

                {/* Tech Stack */}

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-6">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-800 hover:bg-cyan-500 transition py-3 rounded-lg"
                  >
                    {/* <FaGithub /> */}
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 transition py-3 rounded-lg"
                  >
                    {/* <FaExternalLinkAlt /> */}
                    Live
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Project;