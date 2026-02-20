export default function StatsCards({ total, categories, showing }) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6 text-center">
      <div className="p-4 rounded-xl bg-gray-800 dark:bg-gray-900">
        <p className="text-xs text-gray-400 uppercase">Total Items</p>
        <h2 className="text-xl font-bold text-purple-400">{total}</h2>
      </div>

      <div className="p-4 rounded-xl bg-gray-800 dark:bg-gray-900">
        <p className="text-xs text-gray-400 uppercase">Categories</p>
        <h2 className="text-xl font-bold text-pink-400">{categories}</h2>
      </div>

      <div className="p-4 rounded-xl bg-gray-800 dark:bg-gray-900">
        <p className="text-xs text-gray-400 uppercase">Showing</p>
        <h2 className="text-xl font-bold text-green-400">{showing}</h2>
      </div>
    </div>
  );
}