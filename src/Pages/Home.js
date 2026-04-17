
import { useTheme } from "./ThemeContext";

function Home() {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen p-10 ${
        theme === "light"
          ? "bg-white text-black"
          : "bg-gray-800 text-gray-100"
      }`}
    >
      <h1 className="text-4xl font-bold text-center">
        Welcome to <span className="text-yellow-400">My Website</span>
      </h1>
      <p className="text-center mt-4">
        This platform helps you learn full stack development.
      </p>
    </div>
  );
}

export default Home;
