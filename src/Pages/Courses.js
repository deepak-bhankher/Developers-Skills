import React from "react";
import { useTheme } from "./ThemeContext";

const Courses = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`p-10 min-h-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-gradient-to-b from-purple-100 to-white text-gray-800"
          : "bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100"
      }`}
    >
      <h1
        className={`text-4xl font-bold mb-6 ${
          theme === "light" ? "text-purple-700" : "text-purple-300"
        }`}
      >
        Courses
      </h1>

      <p className="text-lg mb-6">
        Choose from our best-in-class development courses:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "React Complete Course", desc: "From basics to advanced with projects." },
          { title: "MERN Stack Bootcamp", desc: "Full-stack course with MongoDB, Express, React, Node." },
          { title: "TailwindCSS Mastery", desc: "Create beautiful UIs fast using Tailwind." },
          { title: "Backend with Node.js", desc: "Learn APIs, JWT, MongoDB and more." },
        ].map((course, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-xl shadow-md hover:shadow-xl transition ${
              theme === "light"
                ? "bg-white text-gray-700"
                : "bg-gray-700 text-gray-200"
            }`}
          >
            <h2
              className={`text-xl font-semibold ${
                theme === "light" ? "text-purple-600" : "text-purple-300"
              }`}
            >
              {course.title}
            </h2>
            <p className="text-sm mt-2">{course.desc}</p>
            <button
              className={`mt-4 px-4 py-2 rounded transition ${
                theme === "light"
                  ? "bg-purple-600 text-white hover:bg-purple-700"
                  : "bg-purple-400 text-gray-900 hover:bg-purple-500"
              }`}
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
