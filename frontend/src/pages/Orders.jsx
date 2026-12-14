import { useState } from "react";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, FilterBar, InfoGrid, Pagination, Stat } from "../components/Card";
import { Field, Select, Textarea, Upload } from "../components/FormControls";
import { Icon } from "../components/Icon";
import { OrderTable } from "../components/OrderTable";
import { useToast } from "../hooks/useToast";

export function Orders({ go }) {
  return (
    <>
      <div className="stat-grid six">
        {[
          ["All orders", "248"],
          ["New", "18"],
          ["In progress", "32"],
          ["Ready", "12"],
          ["Delivered", "186"],
          ["Cancelled", "4"],
        ].map((x, i) => (
          <Stat
            key={x[0]}
            icon={i === 4 ? "check" : "orders"}
            label={x[0]}
            value={x[1]}
            change={i === 0 ? "+12.5%" : "This month"}
            tone={i === 5 ? "red" : i === 3 ? "green" : "blue"}
          />
        ))}
      </div>
      <Card title="All orders" action={<span className="muted">248 total</span>}>
        <FilterBar />
        <OrderTable go={go} />
        <Pagination />
      </Card>
    </>
  );
}

export function OrderForm({ go }) {
  const [step, setStep] = useState(1);
  const sections = ["Customer", "Garment", "Measurements", "Assignment", "Pricing & delivery"];
  return (
    <div className="form-layout">
      <aside className="form-steps">
        {sections.map((x, i) => (
          <button
            className={step === i + 1 ? "active" : step > i + 1 ? "done" : ""}
            onClick={() => setStep(i + 1)}
            key={x}
          >
            <span>{step > i + 1 ? <Icon name="check" size={15} /> : i + 1}</span>
            <b>{x}</b>
          </button>
        ))}
      </aside>
      <div className="form-card">
        <div className="form-card-head">
          <span>STEP {step} OF 5</span>
          <h2>{sections[step - 1]}</h2>
          <p>
            {step === 1
              ? "Choose an existing customer or create a new profile."
              : step === 2
                ? "Tell us what the customer would like made."
                : step === 3
                  ? "Use a saved profile or record fresh measurements."
                  : step === 4
                    ? "Assign the best craftsperson and set priority."
                    : "Finalize pricing, payment and delivery."}
          </p>
        </div>
        {step === 1 && (
          <div className="form-grid">
            <Select
              label="Select existing customer"
              options={[
                "Ahmed Raza · +92 300 1234567",
                "Sana Iqbal · +92 321 4321098",
                "Add new customer…",
              ]}
            />
            <Field label="Customer phone" value="+92 300 1234567" />
            <Field label="Email" value="ahmed.raza@email.com" />
            <Field label="Customer ID" value="CUS-1042" />
          </div>
        )}
        {step === 2 && (
          <>
            <div className="form-grid">
              <Select
                label="Garment category"
                options={["Men's Wear", "Women's Wear", "Alterations", "Formal Wear"]}
              />
              <Select
                label="Garment type"
                options={[
                  "Sherwani",
                  "Shalwar Kameez",
                  "Kurta",
                  "Suit",
                  "Waistcoat",
                  "Custom Outfit",
                ]}
              />
              <Select
                label="Fabric selection"
                options={["Customer supplied", "Italian Wool — Charcoal", "Raw Silk — Ivory"]}
              />
              <Field label="Quantity" type="number" value="1" />
            </div>
            <Upload label="Design reference image" />
          </>
        )}
        {step === 3 && (
          <div className="form-grid">
            <Select
              label="Measurement profile"
              options={["Sherwani · Version 3 · Feb 12, 2026", "Create new measurements…"]}
            />
            <Textarea
              label="Measurement notes"
              placeholder="Allow slightly more room at the shoulders…"
            />
          </div>
        )}
        {step === 4 && (
          <div className="form-grid">
            <Select
              label="Assign tailor"
              options={[
                "Zain Malik · Available",
                "Umar Farooq · 4 active orders",
                "Mariam Ali · Available",
              ]}
            />
            <Select label="Priority" options={["Normal", "Urgent"]} />
            <Field label="Estimated completion" type="date" value="2026-03-01" />
            <Field label="Internal note" placeholder="Final fitting before quality check" />
          </div>
        )}
        {step === 5 && (
          <>
            <div className="form-grid">
              <Field label="Stitching charges" value="35,000" />
              <Field label="Fabric charges" value="0" />
              <Field label="Additional charges" value="3,500" />
              <Field label="Discount" value="0" />
              <Field label="Advance payment" value="15,000" />
              <Select label="Payment method" options={["Cash", "Bank transfer", "Online"]} />
              <Select label="Delivery method" options={["Pickup", "Home delivery"]} />
              <Field label="Delivery date" type="date" value="2026-03-02" />
            </div>
            <div className="total-box">
              <span>
                <small>Order total</small>
                <b>Rs. 38,500</b>
              </span>
              <span>
                <small>Remaining balance</small>
                <b>Rs. 23,500</b>
              </span>
            </div>
          </>
        )}
        <div className="form-footer">
          <Button variant="ghost" onClick={() => go("orders")}>
            Cancel
          </Button>
          <div>
            <Button variant="secondary" onClick={() => go("orders")}>
              Save as draft
            </Button>
            {step < 5 ? (
              <Button onClick={() => setStep(step + 1)} icon="arrow">
                Continue
              </Button>
            ) : (
              <Button onClick={() => go("order-detail")} icon="check">
                Create order
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderDetail({ go }) {
  const [statusIndex, setStatusIndex] = useState(4);
  const [showAssign, setShowAssign] = useState(false);
  const [tailor, setTailor] = useState("Zain Malik");
  const { message: notice, showToast } = useToast();
  const progress = [
    "Order created",
    "Measurements confirmed",
    "Fabric cutting",
    "Stitching started",
    "Quality check",
    "Ready for pickup",
    "Delivered",
  ];
  const advanceStatus = () => {
    const next = Math.min(statusIndex + 1, progress.length - 1);
    setStatusIndex(next);
    showToast(`Order marked as “${progress[next]}”`);
  };
  return (
    <>
      {notice && (
        <div className="toast success">
          <Icon name="check" />
          <span>
            <b>Order updated</b>
            <small>{notice}</small>
          </span>
        </div>
      )}
      <div className="detail-toolbar">
        <div className="person-cell">
          <Avatar name="Ahmed Raza" />
          <span>
            <b>Ahmed Raza</b>
            <small>Ordered Feb 18 · Due Mar 02</small>
          </span>
        </div>
        <div>
          <Button variant="secondary" onClick={() => go("invoice")}>
            Print invoice
          </Button>
          <Button variant="secondary" onClick={() => setShowAssign(true)}>
            Assign tailor
          </Button>
          <Button onClick={() => go("payment-new")}>Record payment</Button>
          {statusIndex < progress.length - 1 && (
            <Button onClick={advanceStatus}>
              {statusIndex === 4 ? "Mark ready" : "Mark delivered"}
            </Button>
          )}
        </div>
      </div>
      <Card title="Order progress">
        <div className="progress-track">
          {progress.map((x, i) => (
            <div
              className={i < statusIndex ? "complete" : i === statusIndex ? "current" : ""}
              key={x}
            >
              <span>{i < statusIndex ? <Icon name="check" size={14} /> : i + 1}</span>
              <b>{x}</b>
              <small>
                {i < statusIndex
                  ? ["Feb 18", "Feb 18", "Feb 20", "Feb 21", "Feb 24", "Feb 25"][i] || "Completed"
                  : i === statusIndex
                    ? "Current stage"
                    : "Pending"}
              </small>
            </div>
          ))}
        </div>
      </Card>
      <div className="detail-grid">
        <div>
          <Card title="Garment information">
            <InfoGrid
              items={[
                ["Garment", "Ivory embroidered sherwani"],
                ["Category", "Men's formal wear"],
                ["Quantity", "1 piece"],
                ["Fabric", "Raw silk · Customer supplied"],
                ["Priority", "Normal"],
                ["Tailor", tailor],
              ]}
            />
            <div className="note-box">
              <b>Stitching instructions</b>
              <p>
                Classic band collar with antique gold buttons. Slightly relaxed shoulders. Match
                embroidery placement to reference.
              </p>
            </div>
          </Card>
          <Card title="Measurements">
            <InfoGrid
              items={[
                ["Neck", "15.5 in"],
                ["Shoulder", "18 in"],
                ["Chest", "40 in"],
                ["Waist", "34 in"],
                ["Sleeve", "25 in"],
                ["Length", "44 in"],
              ]}
            />
            <button className="text-link" onClick={() => go("measurement-profile")}>
              View complete measurement profile →
            </button>
          </Card>
          <Card title="Activity">
            <div className="activity">
              {[
                ["Zain Malik moved order to Stitching", "Today, 10:42 AM"],
                ["Ahmed Khan confirmed fabric cutting", "Feb 20, 4:16 PM"],
                ["Measurements attached by Sara", "Feb 18, 2:34 PM"],
              ].map((x) => (
                <div key={x[0]}>
                  <i />
                  <span>
                    <b>{x[0]}</b>
                    <small>{x[1]}</small>
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div>
          <Card title="Payment summary">
            <div className="payment-summary">
              <span>
                Total price <b>Rs. 38,500</b>
              </span>
              <span>
                Advance paid <b className="green">Rs. 15,000</b>
              </span>
              <hr />
              <span>
                Remaining balance <strong>Rs. 23,500</strong>
              </span>
              <Badge tone="amber">Partially paid</Badge>
            </div>
          </Card>
          <Card title="Customer">
            <div className="customer-side">
              <Avatar name="Ahmed Raza" size="lg" />
              <b>Ahmed Raza</b>
              <span>+92 300 1234567</span>
              <span>ahmed.raza@email.com</span>
              <Button variant="secondary" onClick={() => go("customer-profile")}>
                View profile
              </Button>
            </div>
          </Card>
          <Card title="Finished garment photos">
            <Upload label="Upload photos" />
          </Card>
        </div>
      </div>
      {showAssign && (
        <div className="modal-backdrop" onClick={() => setShowAssign(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">ORDER ST-2026-0248</span>
                <h3>Assign a tailor</h3>
              </div>
              <button onClick={() => setShowAssign(false)}>
                <Icon name="close" />
              </button>
            </div>
            <p>Select the best available craftsperson for this sherwani.</p>
            <div className="tailor-options">
              {[
                ["Zain Malik", "Formal & ceremonial wear", "6 active orders"],
                ["Umar Farooq", "Suits & alterations", "4 active orders"],
                ["Mariam Ali", "Bridal & formal wear", "Available now"],
              ].map((item) => (
                <button
                  className={tailor === item[0] ? "active" : ""}
                  onClick={() => setTailor(item[0])}
                  key={item[0]}
                >
                  <Avatar name={item[0]} />
                  <span>
                    <b>{item[0]}</b>
                    <small>{item[1]}</small>
                  </span>
                  <em>{item[2]}</em>
                  {tailor === item[0] && <Icon name="check" />}
                </button>
              ))}
            </div>
            <div className="modal-actions">
              <Button variant="ghost" onClick={() => setShowAssign(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setShowAssign(false);
                  showToast(`${tailor} has been assigned to this order`);
                }}
              >
                Confirm assignment
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
