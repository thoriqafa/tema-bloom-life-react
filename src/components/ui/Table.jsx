/**
 * Table — columns: [{ key, label, align?: 'left'|'right', render?: (row) => node }]
 * rows: array of objects; rowKey: key field name (default 'id').
 * Responsive: di layar <=640px tabel berubah menjadi kartu bertumpuk
 * (label kolom tampil dari data-label), tanpa scroll horizontal.
 */
export function Table({ columns, rows, rowKey = 'id', caption }) {
  return (
    <div className="b-table-wrap">
      <table className="b-table">
        {caption && <caption style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600 }}>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" style={c.align === 'right' ? { textAlign: 'right' } : undefined}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((c) => (
                <td key={c.key} data-label={c.label} className={c.align === 'right' ? 'b-table__num' : undefined}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
