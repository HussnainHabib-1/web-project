import { Card } from "../components/Card";
import { Icon } from "../components/Icon";
import { notificationsData } from "../services/tailorData";

export function Notifications({ go }) {
  return (
    <Card
      title="Recent notifications"
      action={<button className="text-link">Mark all as read</button>}
    >
      <div className="notification-filters">
        <button className="active">All</button>
        <button>Orders</button>
        <button>Deliveries</button>
        <button>Payments</button>
        <button>Inventory</button>
      </div>
      <div className="notification-list">
        {notificationsData.map((x, i) => (
          <button
            className={i < 3 ? "unread" : ""}
            key={x[1]}
            onClick={() => go(i === 0 ? "order-detail" : i === 3 ? "inventory" : "deliveries")}
          >
            <span className={`notification-icon ${x[4]}`}>
              <Icon name={x[0]} />
            </span>
            <span>
              <b>{x[1]}</b>
              <p>{x[2]}</p>
              <small>{x[3]}</small>
            </span>
            {i < 3 && <i />}
            <Icon name="chevron" />
          </button>
        ))}
      </div>
    </Card>
  );
}
