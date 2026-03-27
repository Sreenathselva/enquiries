import { useState, useEffect } from "react";

const ROWS_PER_PAGE = 10;

export default function Table({ data = [], columns = [] }) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [data]);

//   useEffect(() => {
//     axios
//       axios
//   .get("http://localhost:3001/api/dashboard", {
//     withCredentials: true,
//   })
//   .then((res) => {
//     setData(res.data.data); // 👈 important change
//   });
//   }, []);

  const totalPages = Math.max(1, Math.ceil(data.length / ROWS_PER_PAGE));
  const start = (page - 1) * ROWS_PER_PAGE;
  const slice = data.slice(start, start + ROWS_PER_PAGE);

  return (
    <div className="flex flex-col gap-4">
      {/* Table wrapper */}
      <div className="w-full overflow-x-auto rounded-xl border border-gray-700/50 shadow-2xl">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-900/80 border-b border-gray-700/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-widest text-gray-400 whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/40">
            {slice.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-16 text-center text-gray-500 bg-gray-800/60"
                >
                  <div className="flex flex-col items-center gap-2">
                    <svg className="w-10 h-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <span className="text-sm">No records found</span>
                  </div>
                </td>
              </tr>
            ) : (
              slice.map((row, idx) => (
                <tr
                  key={idx}
                  className="bg-gray-800/60 hover:bg-gray-700/60 transition-colors duration-150 group"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-5 py-3.5 text-gray-300 group-hover:text-white transition-colors duration-150 whitespace-nowrap max-w-[200px] truncate"
                      title={row[col.key] ?? "—"}
                    >
                      {row[col.key] ?? (
                        <span className="text-gray-600 italic">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-gray-500">
          {data.length === 0
            ? "No records"
            : `Showing ${start + 1}–${Math.min(start + ROWS_PER_PAGE, data.length)} of ${data.length}`}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium
              bg-gray-800 border border-gray-700 text-gray-400
              hover:bg-gray-700 hover:text-white hover:border-blue-500/50
              disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-gray-800 disabled:hover:border-gray-700 disabled:hover:text-gray-400
              transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && p - arr[idx - 1] > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((item, idx) =>
                item === "..." ? (
                  <span key={`ellipsis-${idx}`} className="px-1 text-gray-600 text-xs">
                    ···
                  </span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setPage(item)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200
                      ${page === item
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 border border-blue-500"
                        : "bg-gray-800 border border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white hover:border-blue-500/40"
                      }`}
                  >
                    {item}
                  </button>
                )
              )}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium
              bg-gray-800 border border-gray-700 text-gray-400
              hover:bg-gray-700 hover:text-white hover:border-blue-500/50
              disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-gray-800 disabled:hover:border-gray-700 disabled:hover:text-gray-400
              transition-all duration-200"
          >
            Next
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}