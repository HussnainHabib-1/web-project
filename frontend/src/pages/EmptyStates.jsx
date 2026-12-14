import { Button } from "../components/Button";
import { Icon } from "../components/Icon";

export function EmptyStates({ go }) {
  const states = [
    [
      "orders",
      "No orders yet",
      "Create your first order and track every stitch.",
      "Create order",
      "order-new",
    ],
    [
      "users",
      "No customers found",
      "Add customers to keep details in one place.",
      "Add customer",
      "customer-new",
    ],
    [
      "measure",
      "No measurements saved",
      "Replace paper books with digital profiles.",
      "Add measurements",
      "measurement-new",
    ],
    [
      "staff",
      "No tailors added",
      "Build your team and balance workloads.",
      "Add staff",
      "staff-new",
    ],
    [
      "box",
      "No inventory items",
      "Start tracking fabrics and materials.",
      "Add item",
      "inventory-new",
    ],
    [
      "wallet",
      "No payments found",
      "Payments will appear here once recorded.",
      "Record payment",
      "payment-new",
    ],
    [
      "bell",
      "You’re all caught up",
      "New notifications will appear right here.",
      "Go to overview",
      "overview",
    ],
  ];
  return (
    <div className="empty-gallery">
      {states.map((x) => (
        <article key={x[1]}>
          <span>
            <Icon name={x[0]} size={28} />
          </span>
          <h3>{x[1]}</h3>
          <p>{x[2]}</p>
          <Button variant="secondary" onClick={() => go(x[4])}>
            {x[3]}
          </Button>
        </article>
      ))}
    </div>
  );
}
