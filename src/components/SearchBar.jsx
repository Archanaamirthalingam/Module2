export default function SearchBar({search, setSearch, inputRef, handleSearchClick,}) {
  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
      />

      <button
        onClick={handleSearchClick}
        className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 active:scale-95 transition"
      >
        Search
      </button>
    </div>
  );
}