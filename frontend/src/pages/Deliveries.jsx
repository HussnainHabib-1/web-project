import { useState } from "react";
import { StatusBadge } from "../components/Badge";
import { Card, FilterBar, Stat } from "../components/Card";
import { Icon } from "../components/Icon";
import { ordersData } from "../services/tailorData";

export function Deliveries({ go }) {
  const [delivered, setDelivered] = useState(false);
  return (
    <>
      {delivered && (
        <div className="toast success">
          <Icon name="check" />
          <span>
            <b>Delivery confirmed</b>
            <small>ST-2026-0248 was marked as delivered and the customer was notified.</small>
          </span>
        </div>
      )}
      <div className="stat-grid four">
        <Stat icon="truck" label="Today's deliveries" value="6" change="3 completed" />
        <Stat icon="calendar" label="Upcoming" value="18" change="Next 7 days" tone="blue" />
        <Stat icon="check" label="Ready for pickup" value="12" change="Customers notified" />
        <Stat icon="clock" label="Overdue" value="3" change="Needs attention" tone="red" />
      </div>
      <Card title="Delivery schedule">
        <FilterBar filters={["Delivery method", "Status", "Date"]} />
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Order",
                  "Customer",
                  "Garment",
                  "Delivery date",
                  "Method",
                  "Status",
                  "Actions",
                ].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ordersData.slice(0, 4).map((order, index) => (
                <tr key={order[0]} onClick={() => go("order-detail")}>
                  <td>
                    <b>{order[0]}</b>
                  </td>
                  <td>{order[1]}</td>
                  <td>{order[2]}</td>
                  <td>{order[4]}</td>
                  <td>{index % 2 ? "Home delivery" : "Pickup"}</td>
                  <td>
                    <StatusBadge
                      status={
                        index === 0 && delivered
                          ? "Delivered"
                          : index < 2
                            ? "Ready for Pickup"
                            : order[8]
                      }
                    />
                  </td>
                  <td>
                    {index === 0 ? (
                      <button
                        className="table-action"
                        onClick={(event) => {
                          event.stopPropagation();
                          setDelivered(true);
                        }}
                      >
                        {delivered ? "Delivered" : "Mark delivered"}
                      </button>
                    ) : (
                      <button
                        className="table-action"
                        onClick={(event) => {
                          event.stopPropagation();
                          go("order-detail");
                        }}
                      >
                        View order
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
