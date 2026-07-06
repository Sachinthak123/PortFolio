import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navlink = [
    { name: " Home", path: "/" },
    { name: " About", path: "/about" },
    { name: " Contact", path: "/contact" },
    { name: " Project", path: "/project" },
  ];
  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-2xl font-bold">Sachin.</h1>

        <ul className="flex flex-wrap gap-5 mt-3 md:mt-0">
          
            {navlink.map((elem, idx) => {
              return (
                <li key={idx}>
                <Link  to={elem.path}>
                  {elem.name}
                </Link>
          </li>

              );
            })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
