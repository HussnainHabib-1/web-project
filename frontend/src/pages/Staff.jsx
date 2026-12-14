import { Avatar } from "../components/Avatar";
import { Badge, StatusBadge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, FilterBar, Stat } from "../components/Card";
import { Icon } from "../components/Icon";
import { OrderTable } from "../components/OrderTable";
import { staffTeamData } from "../services/tailorData";

export function Staff({ go }) {
  return (
    <>
      <div className="stat-grid four">
        <Stat icon="staff" label="Total staff" value="12" change="+2 this quarter" />
        <Stat icon="check" label="Active tailors" value="9" change="75% of staff" />
        <Stat icon="clock" label="Available now" value="6" change="3 at capacity" tone="blue" />
        <Stat icon="calendar" label="On leave" value="1" change="Returns Mar 01" tone="amber" />
      </div>
      <FilterBar
        placeholder="Search staff by name or skill…"
        filters={["All designations", "Availability"]}
      />
      <div className="staff-grid">
        {staffTeamData.map((x) => (
          <article key={x[0]} onClick={() => go("staff-profile")}>
            <div className="staff-top">
              <Avatar name={x[0]} size="lg" />
              <StatusBadge status={x[4]} />
            </div>
            <h3>{x[0]}</h3>
            <p>{x[1]}</p>
            <div className="staff-skill">
              <small>Specialization</small>
              <b>{x[2]}</b>
            </div>
            <div className="staff-foot">
              <span>
                <small>Active orders</small>
                <b>{x[3]}</b>
              </span>
              <button>
                View profile <Icon name="arrow" size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function StaffProfile({ go }) {
  return (
    <>
      <div className="profile-hero">
        <Avatar name="Zain Malik" size="lg" />
        <div>
          <h2>Zain Malik</h2>
          <p>Master Tailor · Joined June 2022</p>
          <Badge>Available</Badge>
        </div>
        <span />
        <Button variant="secondary">Edit profile</Button>
        <Button onClick={() => go("orders")}>Assign order</Button>
      </div>
      <div className="stat-grid four">
        <Stat icon="orders" label="Active orders" value="6" change="2 due this week" />
        <Stat icon="check" label="Completed" value="284" change="+18 this month" />
        <Stat icon="clock" label="On-time rate" value="96%" change="+2.4%" />
        <Stat icon="chart" label="Quality score" value="4.9/5" change="62 reviews" />
      </div>
      <div className="detail-grid">
        <Card title="Current workload">
          <OrderTable compact go={() => {}} />
        </Card>
        <div>
          <Card title="Skills">
            <div className="tag-list">
              <span>Sherwani</span>
              <span>Formal suits</span>
              <span>Waistcoats</span>
              <span>Hand finishing</span>
            </div>
          </Card>
          <Card title="Performance">
            <div className="performance">
              <span>
                On-time delivery <b>96%</b>
                <i>
                  <em style={{ width: "96%" }} />
                </i>
              </span>
              <span>
                Quality approval <b>98%</b>
                <i>
                  <em style={{ width: "98%" }} />
                </i>
              </span>
              <span>
                Workload capacity <b>72%</b>
                <i>
                  <em style={{ width: "72%" }} />
                </i>
              </span>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
