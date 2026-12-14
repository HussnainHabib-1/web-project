import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, FilterBar, InfoGrid, Pagination, Stat, Tabs } from "../components/Card";
import { Icon } from "../components/Icon";
import { OrderTable } from "../components/OrderTable";
import { customersData } from "../services/tailorData";

export function Customers({ go }) {
  return (
    <>
      <div className="stat-grid four">
        <Stat icon="users" label="Total customers" value="142" change="+8 this month" />
        <Stat icon="plus" label="New this month" value="18" change="+20%" />
        <Stat icon="arrow" label="Returning" value="86" change="61% of total" />
        <Stat
          icon="orders"
          label="Active orders"
          value="42"
          change="Across 36 customers"
          tone="blue"
        />
      </div>
      <Card title="All customers">
        <FilterBar filters={["Newest first", "Active customers"]} />
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Customer ID",
                  "Customer",
                  "Phone",
                  "Email",
                  "Orders",
                  "Total spent",
                  "Last visit",
                  "",
                ].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customersData.map((r) => (
                <tr onClick={() => go("customer-profile")} key={r[0]}>
                  {r.map((x, i) => (
                    <td key={i}>
                      {i === 1 ? (
                        <span className="person-cell">
                          <Avatar name={x} size="sm" />
                          <b>{x}</b>
                        </span>
                      ) : i === 0 || i === 5 ? (
                        <b>{x}</b>
                      ) : (
                        x
                      )}
                    </td>
                  ))}
                  <td>
                    <Icon name="more" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination />
      </Card>
    </>
  );
}

export function CustomerProfile({ go }) {
  return (
    <>
      <div className="profile-hero">
        <Avatar name="Ahmed Raza" size="lg" />
        <div>
          <h2>Ahmed Raza</h2>
          <p>+92 300 1234567 · ahmed.raza@email.com</p>
          <Badge>Active customer</Badge>
        </div>
        <span />
        <Button variant="secondary">Edit profile</Button>
        <Button onClick={() => go("order-new")} icon="plus">
          Create order
        </Button>
      </div>
      <div className="stat-grid four">
        <Stat icon="orders" label="Total orders" value="8" change="Since Mar 2024" />
        <Stat icon="wallet" label="Total spent" value="Rs. 184.5k" change="+Rs. 38.5k this month" />
        <Stat icon="clock" label="Active orders" value="2" change="1 due this week" tone="amber" />
        <Stat icon="calendar" label="Last visit" value="Feb 18" change="6 days ago" tone="blue" />
      </div>
      <Tabs labels={["Overview", "Orders", "Measurements", "Payments", "Notes"]} />
      <div className="detail-grid">
        <div>
          <Card title="Recent orders">
            <OrderTable compact go={go} />
          </Card>
          <Card title="Preferred garments">
            <div className="tag-list">
              <span>Sherwani</span>
              <span>Waistcoat</span>
              <span>Formal suits</span>
              <span>Kurta</span>
            </div>
          </Card>
        </div>
        <div>
          <Card title="Customer details">
            <InfoGrid
              items={[
                ["Customer ID", "CUS-1042"],
                ["Gender", "Male"],
                ["Date of birth", "12 May 1989"],
                ["Address", "Gulberg III, Lahore"],
              ]}
            />
          </Card>
          <Card title="Measurement profiles">
            <button className="profile-row" onClick={() => go("measurement-profile")}>
              <span>
                <Icon name="measure" />
              </span>
              <div>
                <b>Sherwani</b>
                <small>Updated Feb 12 · Version 3</small>
              </div>
              <Icon name="chevron" />
            </button>
            <Button variant="secondary" onClick={() => go("measurement-new")} icon="plus">
              Add measurement
            </Button>
          </Card>
        </div>
      </div>
    </>
  );
}
