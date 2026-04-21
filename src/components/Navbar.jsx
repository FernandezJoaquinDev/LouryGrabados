import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="w-full border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1
          className="text-lg md:text-xl font-semibold text-green-900 cursor-pointer"
          onClick={() => {
            navigate("/");
          }}
        >
          LouryGrabados
        </h1>

        <div className="flex items-center gap-3 md:gap-6">
          <button
            className="text-sm md:text-base text-gray-600 hover:text-green-800 transition cursor-pointer"
            onClick={() => {
              navigate("/about");
            }}
          >
            About
          </button>

          <a
            href="https://www.instagram.com/loury_grabados/"
            target="_blank"
            className="text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2 border border-green-800 text-green-800 rounded-lg hover:bg-green-800 hover:text-white transition"
          >
            Instagram
          </a>
        </div>
      </div>
    </nav>
  );
}
