// src/components/Table.jsx
export default function Table({ columns, data, onRowClick, maxWidth = 'max-w-6xl' }) {
  return (
    <div className={`card overflow-hidden ${maxWidth} mx-auto`}>
      <div className="overflow-x-auto">
        <table className="w-full table-fixed text-sm">
          <thead className="bg-slate-800/70 text-base-sub text-xs uppercase tracking-wide">
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  className={`px-3 py-2 border-b border-slate-700 text-left ${col.headerClass || ''}`}
                >
                  {col.header}
                </th>
              ))}
              <th className="px-3 py-2 border-b border-slate-700 w-20"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {data.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-slate-800/40 cursor-pointer"
                onClick={() => onRowClick?.(row)}
              >
                {columns.map(col => (
                  <td key={col.key} className={`px-3 py-2 truncate ${col.className || ''}`}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                <td className="px-3 py-2 text-right">
                  <span className="text-blue-300 hover:underline">Editar</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
