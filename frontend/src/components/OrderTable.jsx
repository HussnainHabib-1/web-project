import { Avatar } from "./Avatar";
import { StatusBadge } from "./Badge";
import { Icon } from "./Icon";
import { ordersData } from "../services/tailorData";

export function OrderTable({ compact = false, go }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {(compact
              ? ["Order", "Customer", "Garment", "Delivery", "Status", ""]
              : [
                  "Order ID",
                  "Customer",
                  "Garment",
                  "Order date",
                  "Delivery",
                  "Tailor",
                  "Amount",
                  "Payment",
                  "Status",
                  "",
                ]
            ).map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordersData.slice(0, compact ? 4 : 5).map((o) => (
            <tr key={o[0]} onClick={() => go("order-detail")}>
              {compact ? (
                <>
                  <td>
                    <b>{o[0]}</b>
                  </td>
                  <td>
                    <span className="person-cell">
                      <Avatar name={o[1]} size="sm" />
                      <b>{o[1]}</b>
                    </span>
                  </td>
                  <td>{o[2]}</td>
                  <td>{o[4]}</td>
                  <td>
                    <StatusBadge status={o[8]} />
                  </td>
                  <td>
                    <Icon name="chevron" size={15} />
                  </td>
                </>
              ) : (
                <>
                  {o.map((x, j) => (
                    <td key={j}>
                      {j === 0 ? (
                        <b>{x}</b>
                      ) : j === 1 ? (
                        <span className="person-cell">
                          <Avatar name={x} size="sm" />
                          <b>{x}</b>
                        </span>
                      ) : j === 7 || j === 8 ? (
                        <StatusBadge status={x} />
                      ) : (
                        x
                      )}
                    </td>
                  ))}
                  <td>
                    <button>
                      <Icon name="more" />
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
