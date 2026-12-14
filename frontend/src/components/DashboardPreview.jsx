import { Avatar } from "./Avatar";
import { Donut, LargeBars } from "./Charts";
import { Icon } from "./Icon";
import { nav } from "../routes/navigation";

export function DashboardPreview() {
  return (
    <div className="dash-preview">
      <aside>
        <div className="tiny-logo">SF</div>
        {nav.slice(0, 8).map((n, i) => (
          <i className={i === 0 ? "active" : ""} key={n[0]}>
            <Icon name={n[2]} />
          </i>
        ))}
      </aside>
      <div className="preview-main">
        <div className="preview-top">
          <span>
            <small>Overview</small>
            <b>Good morning, Ahmed!</b>
          </span>
          <Avatar name="Ahmed Khan" size="sm" />
        </div>
        <div className="preview-stats">
          {[
            ["Total Orders", "248"],
            ["In Progress", "32"],
            ["Completed", "186"],
            ["Revenue", "Rs. 485k"],
          ].map((s, i) => (
            <div key={s[0]}>
              <small>{s[0]}</small>
              <b>{s[1]}</b>
              <em className={i === 1 ? "amber" : "green"}>+12%</em>
            </div>
          ))}
        </div>
        <div className="preview-panels">
          <div>
            <span className="panel-title">
              Revenue overview <small>Last 6 months</small>
            </span>
            <LargeBars />
          </div>
          <div>
            <span className="panel-title">Order analytics</span>
            <Donut />
          </div>
        </div>
      </div>
    </div>
  );
}
