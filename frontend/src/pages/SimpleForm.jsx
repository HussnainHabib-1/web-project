import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Field, Select, Textarea } from "../components/FormControls";
import { Icon } from "../components/Icon";

export function SimpleForm({ kind, go }) {
  const data = {
    customer: [
      ["Full name", "e.g. Farah Ahmed"],
      ["Phone number", "+92 300 0000000"],
      ["Email address", "farah@email.com"],
      ["Date of birth", ""],
      ["Address", "Street, city"],
    ],
    staff: [
      ["Full name", "e.g. Zain Malik"],
      ["Phone number", "+92 300 0000000"],
      ["Email", "zain@studio.com"],
      ["Joining date", ""],
      ["Address", "Street, city"],
    ],
    inventory: [
      ["Item name", "e.g. Italian Wool"],
      ["SKU", "FAB-0001"],
      ["Color", "Charcoal"],
      ["Fabric type", "Worsted wool"],
      ["Quantity", "25"],
      ["Purchase price", "2,400"],
    ],
  }[kind];
  const selects =
    kind === "customer"
      ? [["Gender", ["Male", "Female", "Prefer not to say"]]]
      : kind === "staff"
        ? [
            ["Designation", ["Master Tailor", "Tailor", "Cutter", "Receptionist"]],
            ["Availability", ["Available", "Busy", "On leave"]],
            ["Salary type", ["Monthly salary", "Per-order rate"]],
          ]
        : [
            ["Category", ["Fabric", "Buttons", "Thread", "Zippers", "Accessories"]],
            ["Unit", ["Meter", "Yard", "Piece", "Roll"]],
            ["Supplier", ["Lahore Textile House", "Add supplier…"]],
          ];
  return (
    <div className="single-form">
      <Card
        title={
          kind === "customer"
            ? "Customer information"
            : kind === "staff"
              ? "Staff information"
              : "Item information"
        }
      >
        <div className="profile-upload">
          <span>
            <Icon name={kind === "inventory" ? "box" : "users"} size={28} />
          </span>
          <div>
            <b>{kind === "inventory" ? "Item image" : "Profile photo"}</b>
            <small>JPG or PNG, up to 5 MB</small>
          </div>
          <Button variant="secondary">Upload</Button>
        </div>
        <div className="form-grid">
          {data.map((x) => (
            <Field
              key={x[0]}
              label={x[0]}
              placeholder={x[1]}
              type={x[0].includes("date") || x[0].includes("birth") ? "date" : "text"}
            />
          ))}
          {selects.map((x) => (
            <Select key={x[0]} label={x[0]} options={x[1]} />
          ))}
        </div>
        <Textarea
          label={
            kind === "inventory"
              ? "Description"
              : kind === "customer"
                ? "Customer notes"
                : "Skills / specialization"
          }
          placeholder="Add useful details…"
        />
        <div className="form-footer">
          <Button
            variant="ghost"
            onClick={() =>
              go(kind === "customer" ? "customers" : kind === "staff" ? "staff" : "inventory")
            }
          >
            Cancel
          </Button>
          <Button
            onClick={() =>
              go(
                kind === "customer"
                  ? "customer-profile"
                  : kind === "staff"
                    ? "staff-profile"
                    : "inventory-detail",
              )
            }
          >
            Save {kind === "inventory" ? "item" : kind}
          </Button>
        </div>
      </Card>
    </div>
  );
}
