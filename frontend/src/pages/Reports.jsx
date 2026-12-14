import { useState } from "react";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { Card, SelectMini, Stat } from "../components/Card";
import { Donut, LargeBars } from "../components/Charts";

export function Reports() {
  const [range, setRange] = useState("Last 30 days");
  return (
    <>
      <div className="report-filter">
        <div>
          <b>Date range</b>
          <span>Feb 01, 2026 — Feb 24, 2026</span>
        </div>
        {["Last 7 days", "Last 30 days", "Last 3 months", "This year"].map((x) => (
          <button className={range === x ? "active" : ""} onClick={() => setRange(x)} key={x}>
            {x}
          </button>
        ))}
      </div>
      <div className="stat-grid four">
        <Stat icon="wallet" label="Revenue" value="Rs. 485k" change="+15.8%" />
        <Stat icon="orders" label="Orders" value="68" change="+12.5%" />
        <Stat icon="users" label="New customers" value="18" change="+20%" />
        <Stat icon="check" label="Avg. order value" value="Rs. 21.4k" change="+4.8%" />
      </div>
      <div className="dashboard-grid">
        <Card
          className="revenue-card"
          title="Revenue trend"
          action={<SelectMini label="Monthly" />}
        >
          <LargeBars labels />
        </Card>
        <Card title="Orders by status">
          <Donut />
          <div className="legend">
            <span>
              <i className="blue" />
              In progress <b>32</b>
            </span>
            <span>
              <i className="green" />
              Completed <b>186</b>
            </span>
            <span>
              <i className="amber" />
              Pending <b>18</b>
            </span>
          </div>
        </Card>
        <Card title="Popular garment types">
          <div className="performance">
            {[
              ["Sherwani", "84%"],
              ["Formal suits", "68%"],
              ["Dresses", "52%"],
              ["Alterations", "38%"],
            ].map((x) => (
              <span key={x[0]}>
                {x[0]}
                <b>{x[1]}</b>
                <i>
                  <em style={{ width: x[1] }} />
                </i>
              </span>
            ))}
          </div>
        </Card>
        <Card title="Best-performing tailors">
          <div className="rank-list">
            {[
              ["1", "Zain Malik", "96% on time"],
              ["2", "Mariam Ali", "94% on time"],
              ["3", "Umar Farooq", "91% on time"],
            ].map((x) => (
              <div key={x[0]}>
                <b>{x[0]}</b>
                <Avatar name={x[1]} size="sm" />
                <span>
                  <strong>{x[1]}</strong>
                  <small>{x[2]}</small>
                </span>
                <Badge>Excellent</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
