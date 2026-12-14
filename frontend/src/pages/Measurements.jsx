import { Avatar } from "../components/Avatar";
import { Button } from "../components/Button";
import { Card, FilterBar, InfoGrid, Pagination } from "../components/Card";
import { Field, Select, Textarea, Upload } from "../components/FormControls";
import { Icon } from "../components/Icon";
import { measurementProfilesData } from "../services/tailorData";

export function Measurements({ go }) {
  return (
    <Card title="Saved measurement profiles">
      <FilterBar
        placeholder="Search customer or measurement ID…"
        filters={["Men's measurements", "Last updated"]}
      />
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {[
                "Measurement ID",
                "Customer",
                "Garment type",
                "Profile",
                "Last updated",
                "Version",
                "",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {measurementProfilesData.map((r) => (
              <tr key={r[0]} onClick={() => go("measurement-profile")}>
                {r.map((x, i) => (
                  <td key={i}>
                    {i === 1 ? (
                      <span className="person-cell">
                        <Avatar name={x} size="sm" />
                        <b>{x}</b>
                      </span>
                    ) : i === 0 ? (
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
  );
}

export function MeasurementForm({ go }) {
  const fields = [
    "Neck",
    "Shoulder",
    "Chest",
    "Waist",
    "Hip",
    "Sleeve length",
    "Armhole",
    "Shirt length",
    "Trouser waist",
    "Trouser length",
    "Thigh",
    "Knee",
    "Bottom opening",
  ];
  return (
    <div className="measurement-layout">
      <div>
        <Card title="Profile details">
          <div className="form-grid">
            <Select
              label="Select customer"
              options={["Ahmed Raza · CUS-1042", "Sana Iqbal · CUS-1041"]}
            />
            <Select
              label="Garment type"
              options={[
                "Sherwani",
                "Shalwar Kameez",
                "Shirt",
                "Trouser",
                "Waistcoat",
                "Suit",
                "Dress",
                "Custom",
              ]}
            />
            <Select label="Measurement unit" options={["Inches", "Centimeters"]} />
            <Field label="Measurement date" type="date" value="2026-02-24" />
          </div>
        </Card>
        <Card title="Body measurements">
          <div className="measurement-fields">
            {fields.map((x, i) => (
              <Field key={x} label={x} placeholder={i % 3 === 0 ? "15.5" : "—"} />
            ))}
          </div>
          <Textarea
            label="Special instructions"
            placeholder="Posture, fit preference, asymmetry or other fitting notes…"
          />
          <Upload label="Reference image" />
        </Card>
        <div className="sticky-actions">
          <Button variant="ghost" onClick={() => go("measurements")}>
            Cancel
          </Button>
          <Button variant="secondary" onClick={() => go("order-new")}>
            Save & create order
          </Button>
          <Button onClick={() => go("measurement-profile")}>Save measurements</Button>
        </div>
      </div>
      <Card title="Measurement guide">
        <div className="body-guide">
          <div className="body-shape">
            <i className="head" />
            <i className="torso" />
            <i className="legs" />
          </div>
          {[
            ["1", "Neck", "Around the collar base"],
            ["2", "Chest", "Fullest part, tape level"],
            ["3", "Waist", "Natural waistline"],
            ["4", "Sleeve", "Shoulder to wrist"],
            ["5", "Length", "Shoulder to desired hem"],
          ].map((x) => (
            <span key={x[0]}>
              <b>{x[0]}</b>
              <small>
                <strong>{x[1]}</strong>
                {x[2]}
              </small>
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function MeasurementProfile({ go }) {
  const m = [
    ["Neck", "15.5 in"],
    ["Shoulder", "18 in"],
    ["Chest", "40 in"],
    ["Waist", "34 in"],
    ["Hip", "40 in"],
    ["Sleeve length", "25 in"],
    ["Armhole", "18 in"],
    ["Sherwani length", "44 in"],
    ["Trouser waist", "34 in"],
    ["Trouser length", "41 in"],
    ["Thigh", "23 in"],
    ["Bottom opening", "14 in"],
  ];
  return (
    <>
      <div className="detail-toolbar">
        <div className="person-cell">
          <Avatar name="Ahmed Raza" />
          <span>
            <b>Ahmed Raza</b>
            <small>CUS-1042 · +92 300 1234567</small>
          </span>
        </div>
        <div>
          <Button variant="secondary">Duplicate</Button>
          <Button variant="secondary">Print</Button>
          <Button onClick={() => go("order-new")}>Create order</Button>
        </div>
      </div>
      <div className="detail-grid">
        <Card title="Measurements">
          <div className="measure-table">
            {m.map((x) => (
              <span key={x[0]}>
                <small>{x[0]}</small>
                <b>{x[1]}</b>
              </span>
            ))}
          </div>
          <div className="note-box">
            <b>Special instructions</b>
            <p>
              Relaxed fit at shoulders. Right shoulder sits 0.5 in lower. Keep sleeve opening
              slightly narrow.
            </p>
          </div>
        </Card>
        <div>
          <Card title="Profile details">
            <InfoGrid
              items={[
                ["Garment", "Sherwani"],
                ["Profile", "Men"],
                ["Unit", "Inches"],
                ["Measured by", "Sara Ahmed"],
                ["Last updated", "Feb 12, 2026"],
                ["Version", "3"],
              ]}
            />
          </Card>
          <Card title="Version history">
            <div className="version-list">
              {[
                ["v3", "Feb 12, 2026", "Current"],
                ["v2", "Sep 04, 2025", "View"],
                ["v1", "Mar 18, 2024", "View"],
              ].map((x) => (
                <button key={x[0]}>
                  <b>{x[0]}</b>
                  <span>{x[1]}</span>
                  <small>{x[2]}</small>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
