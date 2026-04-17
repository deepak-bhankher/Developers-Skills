
import { useTheme } from "./ThemeContext";

const Backend = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`p-10 min-h-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-gray-50 text-gray-800"
          : "bg-gray-900 text-gray-100"
      }`}
    >
      <h1
        className={`text-4xl font-bold mb-6 ${
          theme === "light" ? "text-green-700" : "text-green-400"
        }`}
      >
        Backend Development
      </h1>

      <p className="text-lg mb-6">
        Backend development involves server-side logic, databases, and APIs.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {["Node.js", "Express.js", "MongoDB", "SQL", "Authentication", "REST APIs"].map(
          (tech) => (
            <div
              key={tech}
              className={`p-6 rounded-lg shadow-md hover:shadow-xl transition ${
                theme === "light"
                  ? "bg-white text-gray-700"
                  : "bg-gray-700 text-gray-200"
              }`}
            >
              <h2
                className={`text-xl font-semibold ${
                  theme === "light" ? "text-green-600" : "text-green-300"
                }`}
              >
                {tech}
              </h2>
              <p className="text-sm mt-2">
                Master backend with {tech} to build powerful apps.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Backend;
