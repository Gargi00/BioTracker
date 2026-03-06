import type { Medicine } from "../types/api-types";

export interface InventoryTableProps {
  items: Medicine[];
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString();
}

export function InventoryTable(props: InventoryTableProps) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Batch ID</th>
            <th>Name</th>
            <th>Expiry</th>
            <th>Storage Temp (°C)</th>
            <th>Safety</th>
          </tr>
        </thead>
        <tbody>
          {props.items.length === 0 ? (
            <tr>
              <td colSpan={5} className="muted">
                No inventory records yet.
              </td>
            </tr>
          ) : (
            props.items.map((item) => {
              const isHighTemp = item.storageTemp > 25;
              return (
                <tr key={item._id} className={isHighTemp ? "row--hot" : ""}>
                  <td className="mono">{item.batchId}</td>
                  <td>{item.name}</td>
                  <td>{formatDate(item.expiryDate)}</td>
                  <td>{item.storageTemp.toFixed(1)}</td>
                  <td>
                    {isHighTemp ? (
                      <span className="badge badge--danger">
                        High Temp Warning
                      </span>
                    ) : (
                      <span className="badge badge--ok">OK</span>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

