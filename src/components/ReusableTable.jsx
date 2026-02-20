export default function ReusableTable({ columns, data }) {
  return (
    <div className="rounded-2xl overflow-hidden border dark:border-gray-700 border-gray-300 mb-6">
      <table className="w-full text-left">
        <thead className="bg-gray-200 dark:bg-gray-800 text-xs uppercase text-gray-600 dark:text-gray-400">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="px-4 py-3">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row) => (
              <tr
                key={row.id}
                className="border-t dark:border-gray-700 border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                {columns.map((col, i) => (
                  <td key={i} className="px-4 py-3">
                    {col.accessor === "name" ? (
                      <div className="flex items-center gap-2">
                        <span>{row.emoji}</span>
                        <span>{row.name}</span>
                      </div>
                    ) : col.accessor === "price" ? (
                      <span className="font-bold text-green-500">
                        ₹{row.price.toLocaleString("en-IN")}
                      </span>
                    ) : (
                      row[col.accessor]
                    )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center py-8 text-gray-400">
                🔍 No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}