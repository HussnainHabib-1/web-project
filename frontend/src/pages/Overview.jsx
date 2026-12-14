import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, SelectMini, Stat } from "../components/Card";
import { Donut, LargeBars } from "../components/Charts";
import { Icon } from "../components/Icon";
import { OrderTable } from "../components/OrderTable";

export function Overview({ go }) {
  return (
    <>
      <div className="overview-head">
        <div>
          <span className="eyebrow">TUESDAY, FEBRUARY 24</span>
          <h1>Good morning, Ahmed!</h1>
          <p>Here’s what’s happening in your tailoring business today.</p>
        </div>
        <Button icon="plus" onClick={() => go("order-new")}>
          Create new order
        </Button>
      </div>
      <div className="stat-grid five">
        <Stat icon="orders" label="Total orders" value="248" change="+12.5%" />
        <Stat icon="clock" label="Pending orders" value="32" change="+4 this week" tone="amber" />
        <Stat icon="check" label="Completed" value="186" change="+18.2%" />
        <Stat icon="users" label="Total customers" value="142" change="+8 this month" />
        <Stat icon="wallet" label="Monthly revenue" value="Rs. 485k" change="+15.8%" />
      </div>
      <div className="dashboard-grid">
        <Card
          className="revenue-card"
          title="Revenue overview"
          action={<SelectMini label="Last 6 months" />}
        >
          <div className="revenue-value">
            <b>Rs. 2,420,000</b>
            <Badge>+15.8%</Badge>
          </div>
          <p className="muted">Total revenue this period</p>
          <LargeBars labels />
        </Card>
        <Card
          title="Order analytics"
          action={
            <button className="text-link" onClick={() => go("reports")}>
              View report
            </button>
          }
        >
          <Donut />
          <div className="legend">
            {[
              ["Pending", "32", "amber"],
              ["In progress", "48", "blue"],
              ["Completed", "186", "green"],
              ["Delivered", "154", "cream"],
            ].map((x) => (
              <span key={x[0]}>
                <i className={x[2]} />
                {x[0]}
                <b>{x[1]}</b>
              </span>
            ))}
          </div>
        </Card>
      </div>
      <div className="dashboard-grid lower">
        <Card
          title="Upcoming deliveries"
          action={
            <button className="text-link" onClick={() => go("deliveries")}>
              View all
            </button>
          }
        >
          <OrderTable compact go={go} />
        </Card>
        <Card title="Quick actions">
          <div className="quick-grid">
            {[
              ["orders", "Create new order", "order-new"],
              ["users", "Add customer", "customer-new"],
              ["measure", "Add measurement", "measurement-new"],
              ["wallet", "Record payment", "payment-new"],
            ].map((x) => (
              <button key={x[1]} onClick={() => go(x[2])}>
                <span>
                  <Icon name={x[0]} />
                </span>
                {x[1]}
                <Icon name="arrow" size={15} />
              </button>
            ))}
          </div>
          <div className="stock-alert">
            <span>
              <Icon name="box" />
            </span>
            <div>
              <b>3 items are running low</b>
              <small>Italian wool, pearl buttons and navy thread</small>
            </div>
            <button onClick={() => go("inventory")}>Review stock</button>
          </div>
        </Card>
      </div>
    </>
  );
}
