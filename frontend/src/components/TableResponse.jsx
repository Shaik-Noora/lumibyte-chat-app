export default function TableResponse({ data }) {
  if (!Array.isArray(data) || data.length === 0) return null;

  const keys = Object.keys(data[0]);

  return (
    <div className="mt-2 overflow-x-auto">
      <table className="min-w-full text-xs border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 dark:bg-[#2a2a2a]">
          <tr>
            {keys.map((k) => (
              <th key={k} className="px-2 py-1 text-left capitalize">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t border-gray-200 dark:border-gray-700">
              {keys.map((k) => (
                <td key={k} className="px-2 py-1">
                  {row[k]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
