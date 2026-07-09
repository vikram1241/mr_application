import { Card } from './Card.jsx';

/**
 * Minimal, dependency-free data table.
 * columns: [{ key, header, render?(row), className? }]
 */
export default function DataTable({ columns, rows, empty = 'No records.', keyField = 'id' }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line bg-surface text-left text-muted">
              {columns.map((c) => (
                <th key={c.key} className={`px-4 py-3 font-semibold ${c.className || ''}`}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-muted">{empty}</td></tr>
            ) : rows.map((row, i) => (
              <tr key={row[keyField] ?? i} className="border-b border-line last:border-0 hover:bg-surface">
                {columns.map((c) => (
                  <td key={c.key} className={`px-4 py-3 ${c.className || ''}`}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
