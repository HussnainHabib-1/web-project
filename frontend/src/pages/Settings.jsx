import { useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Field, Select, Textarea } from "../components/FormControls";
import { Icon } from "../components/Icon";

function EmptyInline({ title, text }) {
  return (
    <div className="empty-inline">
      <span>
        <Icon name="settings" size={28} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <Button>Configure settings</Button>
    </div>
  );
}

export function Settings() {
  const [tab, setTab] = useState("Business Profile");
  const tabs = [
    "Business Profile",
    "General Settings",
    "Order Settings",
    "Measurement Units",
    "Notifications",
    "Staff & Permissions",
    "Security",
    "Subscription",
  ];
  return (
    <div className="settings-layout">
      <aside>
        {tabs.map((x) => (
          <button className={tab === x ? "active" : ""} onClick={() => setTab(x)} key={x}>
            {x}
            <Icon name="chevron" size={14} />
          </button>
        ))}
      </aside>
      <Card title={tab}>
        {tab === "Business Profile" ? (
          <>
            <div className="profile-upload">
              <span className="business-logo">NA</span>
              <div>
                <b>Business logo</b>
                <small>Recommended size 400×400 px</small>
              </div>
              <Button variant="secondary">Change logo</Button>
            </div>
            <div className="form-grid">
              <Field label="Business name" value="Noor Atelier" />
              <Field label="Phone" value="+92 42 3578 0091" />
              <Field label="Email" value="hello@nooratelier.pk" />
              <Field label="Website" value="www.nooratelier.pk" />
            </div>
            <Textarea label="Business address" placeholder="24-C, Gulberg III, Lahore" />
            <div className="form-footer">
              <span />
              <Button>Save changes</Button>
            </div>
          </>
        ) : tab === "Order Settings" ? (
          <>
            <div className="form-grid">
              <Field label="Order ID prefix" value="ST" />
              <Field label="Default delivery time" value="14 days" />
              <Select
                label="Default currency"
                options={["PKR — Pakistani Rupee", "USD — US Dollar"]}
              />
              <Select label="Default order status" options={["New", "Confirmed"]} />
            </div>
            <div className="form-footer">
              <span />
              <Button>Save changes</Button>
            </div>
          </>
        ) : tab === "Measurement Units" ? (
          <div className="choice-cards">
            <label>
              <input type="radio" name="unit" defaultChecked />
              <b>Inches</b>
              <small>Imperial measurement system</small>
            </label>
            <label>
              <input type="radio" name="unit" />
              <b>Centimeters</b>
              <small>Metric measurement system</small>
            </label>
          </div>
        ) : tab === "Security" ? (
          <div className="security-list">
            {[
              ["Change password", "Last changed 4 months ago"],
              ["Two-factor authentication", "Add an extra layer of security"],
              ["Active sessions", "2 devices currently signed in"],
            ].map((x) => (
              <div key={x[0]}>
                <span>
                  <b>{x[0]}</b>
                  <small>{x[1]}</small>
                </span>
                <Button variant="secondary">Manage</Button>
              </div>
            ))}
          </div>
        ) : (
          <EmptyInline
            title={`${tab} settings`}
            text="Configure preferences for your studio. Your changes are saved securely."
          />
        )}
      </Card>
    </div>
  );
}
