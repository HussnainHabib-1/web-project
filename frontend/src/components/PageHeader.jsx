import { Button } from "./Button";
import { downloadFile } from "../utils/helpers";

export function PageHeader({ title, subtitle, page, go }) {
  const actions = {
    orders: ["Create new order", "order-new"],
    customers: ["Add new customer", "customer-new"],
    measurements: ["Add measurements", "measurement-new"],
    staff: ["Add staff member", "staff-new"],
    inventory: ["Add inventory item", "inventory-new"],
    payments: ["Record payment", "payment-new"],
  };
  return (
    <div className="page-header">
      <div>
        <span className="breadcrumbs">
          Workspace <b>/</b> {title}
        </span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="page-actions">
        {(page === "reports" || page === "invoice") && (
          <Button
            variant="secondary"
            icon="download"
            onClick={() =>
              downloadFile(
                page === "reports" ? "stitch-flow-report.csv" : "invoice-INV-2026-0248.txt",
                page === "reports"
                  ? "Metric,Value\nRevenue,485000\nOrders,68\nNew Customers,18\nAverage Order Value,21400"
                  : "STITCH FLOW\nInvoice #INV-2026-0248\nCustomer: Ahmed Raza\nTotal: Rs. 38,500\nPaid in full",
              )
            }
          >
            {page === "reports" ? "Export report" : "Download PDF"}
          </Button>
        )}
        {actions[page] && (
          <Button icon="plus" onClick={() => go(actions[page][1])}>
            {actions[page][0]}
          </Button>
        )}
        {page.includes("detail") && (
          <Button
            icon="edit"
            onClick={() =>
              go(
                page === "order-detail"
                  ? "order-new"
                  : page === "inventory-detail"
                    ? "inventory-new"
                    : page,
              )
            }
          >
            Edit
          </Button>
        )}
      </div>
    </div>
  );
}
