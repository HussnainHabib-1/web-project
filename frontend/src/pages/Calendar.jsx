import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, SelectMini } from "../components/Card";
import { calendarEventsData } from "../services/tailorData";

export function Calendar({ go }) {
  const days = Array.from({ length: 35 }, (_, i) => (i < 2 ? "" : String(i - 1)));
  return (
    <Card
      title="February 2026"
      action={
        <div className="calendar-actions">
          <Button variant="secondary">Today</Button>
          <SelectMini label="Month" />
        </div>
      }
    >
      <div className="calendar-filters">
        <Badge tone="blue">All events</Badge>
        <span>
          <i className="blue" />
          Stitching
        </span>
        <span>
          <i className="amber" />
          Fittings
        </span>
        <span>
          <i className="green" />
          Delivery
        </span>
      </div>
      <div className="calendar-grid">
        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((x) => (
          <b key={x}>{x}</b>
        ))}
        {days.map((d, i) => (
          <div className={d === "24" ? "today" : ""} key={i}>
            <span>{d}</span>
            {calendarEventsData[d]?.map((e, j) => (
              <button
                onClick={() => go("order-detail")}
                className={j % 2 ? "amber" : d === "7" || d === "24" ? "green" : "blue"}
                key={e}
              >
                {e}
              </button>
            ))}
          </div>
        ))}
      </div>
    </Card>
  );
}
