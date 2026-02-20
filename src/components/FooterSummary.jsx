export default function FooterSummary({ totalPrice, clickDisplay }) {
  return (
    <div className="flex gap-4 flex-wrap">
      <div className="flex-1 p-4 rounded-xl bg-gray-800 dark:bg-gray-900">
        <p className="text-xs text-gray-400 uppercase">Total Value</p>
        <h2 className="text-xl font-bold text-green-400">
          ₹{totalPrice.toLocaleString("en-IN")}
        </h2>
      </div>

      <div className="flex-1 p-4 rounded-xl bg-gray-800 dark:bg-gray-900">
        <p className="text-xs text-gray-400 uppercase">Search Clicks</p>
        <h2 className="text-xl font-bold text-pink-400">
          {clickDisplay}
        </h2>
      </div>
    </div>
  );
}