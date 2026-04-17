
import { useTheme } from "./ThemeContext";

const Frontend = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`p-10 min-h-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-gradient-to-b from-blue-50 to-white text-gray-800"
          : "bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100"
      }`}
    >
      <h1
        className={`text-4xl font-bold mb-6 ${
          theme === "light" ? "text-blue-700" : "text-yellow-400"
        }`}
      >
        Frontend Development
      </h1>

      <p className="text-lg mb-6">
        Frontend development focuses on the visual parts of a website or app. It includes HTML, CSS, JavaScript and frameworks like React, Vue, Angular.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {["HTML", "CSS", "JavaScript", "React", "TailwindCSS", "Next.js"].map(
          (tech) => (
            <div
              key={tech}
              className={`p-6 rounded-lg shadow-md hover:shadow-xl transition ${
                theme === "light" ? "bg-white text-gray-700" : "bg-gray-700 text-gray-200"
              }`}
            >
              <h2
                className={`text-xl font-semibold ${
                  theme === "light" ? "text-blue-600" : "text-yellow-300"
                }`}
              >
                {tech}
              </h2>
              <p className="text-sm mt-2">
                Learn how to build fast and responsive UI using {tech}.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Frontend;
