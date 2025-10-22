export default function ResultsTable({ results }) {
  if (results.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-400 text-lg">
          No results yet. Run your first AEO check above!
        </p>
      </div>
    )
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th className="table-header">Keyword</th>
            <th className="table-header">Location</th>
            <th className="table-header">Engine</th>
            <th className="table-header">AEO Detected</th>
            <th className="table-header">Competitors Mentioned</th>
            <th className="table-header">Timestamp</th>
            <th className="table-header">Screenshot</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result, index) => (
            <tr
              key={index}
              className="hover:bg-ce-navy transition-colors duration-200"
            >
              <td className="table-cell font-medium text-ce-green">
                {result.keyword}
              </td>
              <td className="table-cell text-gray-300">
                {result.location || 'N/A'}
              </td>
              <td className="table-cell text-gray-300">
                {result.engine}
              </td>
              <td className="table-cell">
                {result.aeoDetected ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-900/50 text-green-400 border border-green-700">
                    ✅ Detected
                  </span>
                ) : (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-red-900/50 text-red-400 border border-red-700">
                    ❌ Not Found
                  </span>
                )}
              </td>
              <td className="table-cell text-gray-300 max-w-xs">
                <div className="truncate" title={result.competitors}>
                  {result.competitors || 'N/A'}
                </div>
              </td>
              <td className="table-cell text-gray-400 text-sm">
                {new Date(result.timestamp).toLocaleString()}
              </td>
              <td className="table-cell">
                {result.screenshot ? (
                  <a
                    href={result.screenshot}
                    download={`aeo-screenshot-${result.keyword}.png`}
                    className="text-ce-gold hover:text-ce-green transition-colors underline"
                  >
                    Download
                  </a>
                ) : (
                  <span className="text-gray-500">N/A</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
