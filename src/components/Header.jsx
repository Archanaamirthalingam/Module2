export default function Header({ darkMode, setDarkMode }) {
  return (
    <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Product Dashboard
        </h1>
        <p className="text-gray-400 text-sm">Smart inventory & price tracker</p>
      </div>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-4 py-2 rounded-full border dark:border-gray-600 border-gray-300 hover:ring-2 hover:ring-purple-400 transition"
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}