import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, FilterBar, SelectMini, Stat } from "../components/Card";
import { Donut, LargeBars } from "../components/Charts";
import { Field, Select, Textarea } from "../components/FormControls";
import { Icon } from "../components/Icon";
import { Logo } from "../components/Logo";
import { paymentTransactionsData } from "../services/tailorData";

export function Payments({ go }) {
  return (
    <>
      <div className="stat-grid four">
        <Stat icon="wallet" label="Total revenue" value="Rs. 2.42m" change="+15.8%" />
        <Stat icon="check" label="Received" value="Rs. 1.96m" change="81% collected" />
        <Stat icon="clock" label="Outstanding" value="Rs. 460k" change="32 orders" tone="amber" />
        <Stat
          icon="wallet"
          label="Today's collection"
          value="Rs. 68k"
          change="6 payments"
          tone="blue"
        />
      </div>
      <div className="dashboard-grid">
        <Card
          className="revenue-card"
          title="Revenue"
          action={<SelectMini label="Last 6 months" />}
        >
          <LargeBars labels />
        </Card>
        <Card title="Collection overview">
          <Donut />
          <div className="legend">
            <span>
              <i className="green" />
              Received <b>81%</b>
            </span>
            <span>
              <i className="amber" />
              Outstanding <b>19%</b>
            </span>
          </div>
        </Card>
      </div>
      <Card title="Payment history">
        <FilterBar
          placeholder="Search transaction, customer or order…"
          filters={["All methods", "All statuses", "Date"]}
        />
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Transaction",
                  "Customer",
                  "Order ID",
                  "Date",
                  "Amount",
                  "Method",
                  "Status",
                  "",
                ].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paymentTransactionsData.map((r) => (
                <tr key={r[0]} onClick={() => go("invoice")}>
                  {r.map((x, i) => (
                    <td key={i}>
                      {i === 0 || i === 4 ? <b>{x}</b> : i === 6 ? <Badge>{x}</Badge> : x}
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
      </Card>
    </>
  );
}

export function PaymentForm({ go }) {
  return (
    <div className="single-form">
      <Card title="Payment details">
        <div className="form-grid">
          <Select
            label="Select customer"
            options={["Ahmed Raza · CUS-1042", "Sana Iqbal · CUS-1041"]}
          />
          <Select
            label="Select order"
            options={["ST-2026-0248 · Sherwani", "ST-2026-0231 · Waistcoat"]}
          />
          <Field label="Order total" value="Rs. 38,500" />
          <Field label="Already paid" value="Rs. 15,000" />
          <Field label="Remaining balance" value="Rs. 23,500" />
          <Field label="Payment amount" value="23,500" />
          <Select label="Payment method" options={["Cash", "Bank transfer", "Online"]} />
          <Field label="Transaction reference" placeholder="Optional" />
          <Field label="Payment date" type="date" value="2026-02-24" />
        </div>
        <Textarea label="Notes" placeholder="Add a note to this payment…" />
        <div className="form-footer">
          <Button variant="ghost" onClick={() => go("order-detail")}>
            Cancel
          </Button>
          <Button variant="secondary" onClick={() => go("invoice")}>
            Save & print receipt
          </Button>
          <Button onClick={() => go("invoice")}>Save payment</Button>
        </div>
      </Card>
    </div>
  );
}

export function Invoice() {
  const shareInvoice = async () => {
    const text = "Stitch Flow Invoice #INV-2026-0248 — Ahmed Raza — Rs. 38,500";
    if (navigator.share) {
      await navigator.share({ title: "Invoice #INV-2026-0248", text });
    } else {
      await navigator.clipboard?.writeText(text);
    }
  };
  return (
    <>
      <div className="invoice-screen-actions">
        <span>Payment completed successfully. Receipt INV-2026-0248 is ready.</span>
        <Button variant="secondary" onClick={() => window.print()}>
          Print invoice
        </Button>
        <Button variant="secondary" onClick={shareInvoice}>
          Share invoice
        </Button>
      </div>
      <div className="invoice">
        <div className="invoice-head">
          <Logo />
          <span>
            <b>INVOICE</b>
            <small>#INV-2026-0248</small>
          </span>
        </div>
        <div className="invoice-meta">
          <span>
            <small>FROM</small>
            <b>Noor Atelier</b>
            <p>
              24-C, Gulberg III, Lahore
              <br />
              +92 42 3578 0091
              <br />
              hello@nooratelier.pk
            </p>
          </span>
          <span>
            <small>BILL TO</small>
            <b>Ahmed Raza</b>
            <p>
              18-B Model Town, Lahore
              <br />
              +92 300 1234567
              <br />
              ahmed.raza@email.com
            </p>
          </span>
          <span>
            <small>INVOICE DATE</small>
            <b>February 24, 2026</b>
            <small>DUE DATE</small>
            <b>March 02, 2026</b>
          </span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Qty</th>
              <th>Unit price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>Custom embroidered sherwani</b>
                <small>Raw silk · Ivory · Order ST-2026-0248</small>
              </td>
              <td>1</td>
              <td>Rs. 35,000</td>
              <td>
                <b>Rs. 35,000</b>
              </td>
            </tr>
            <tr>
              <td>
                <b>Antique gold button set</b>
              </td>
              <td>1</td>
              <td>Rs. 3,500</td>
              <td>
                <b>Rs. 3,500</b>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="invoice-total">
          <span>
            Subtotal <b>Rs. 38,500</b>
          </span>
          <span>
            Discount <b>Rs. 0</b>
          </span>
          <span>
            Advance paid <b>− Rs. 15,000</b>
          </span>
          <hr />
          <span className="grand">
            Balance due <b>Rs. 23,500</b>
          </span>
          <Badge tone="green">Paid in full</Badge>
        </div>
        <div className="invoice-note">
          <b>Thank you for choosing Noor Atelier.</b>
          <p>
            We appreciate your trust in our craft. For questions about this invoice, contact us at
            +92 42 3578 0091.
          </p>
        </div>
      </div>
    </>
  );
}
