import PropTypes from "prop-types";
import "./table.css";

function renderCellValue(value) {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return value;
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

export function Table({ columns, rows, keyField = "id", empty }) {
  if (!rows?.length) {
    return <div className="rw-table__empty">{renderCellValue(empty || "No data")}</div>;
  }
  return (
    <div className="rw-table__wrap">
      <table className="rw-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>{renderCellValue(c.header)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[keyField]}>
              {columns.map((c) => (
                <td key={c.key}>{c.cell ? c.cell(r) : renderCellValue(r[c.key])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

Table.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.node.isRequired,
      cell: PropTypes.func,
    })
  ).isRequired,
  rows: PropTypes.arrayOf(PropTypes.object),
  keyField: PropTypes.string,
  empty: PropTypes.node,
};


