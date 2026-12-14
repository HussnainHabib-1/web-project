import { PageHeader } from "../components/PageHeader";
import { useHashRoute } from "../hooks/useHashRoute";
import { AppShell } from "../layouts/AppShell";
import { About } from "../pages/About";
import { AuthPage } from "../pages/AuthPage";
import { Calendar } from "../pages/Calendar";
import { Contact } from "../pages/Contact";
import { CustomerProfile, Customers } from "../pages/Customers";
import { Deliveries } from "../pages/Deliveries";
import { EmptyStates } from "../pages/EmptyStates";
import { Inventory, InventoryDetail } from "../pages/Inventory";
import { Landing } from "../pages/Landing";
import { MeasurementForm, MeasurementProfile, Measurements } from "../pages/Measurements";
import { NotFound } from "../pages/NotFound";
import { Notifications } from "../pages/Notifications";
import { OrderDetail, OrderForm, Orders } from "../pages/Orders";
import { Overview } from "../pages/Overview";
import { Invoice, PaymentForm, Payments } from "../pages/Payments";
import { Reports } from "../pages/Reports";
import { Settings } from "../pages/Settings";
import { SimpleForm } from "../pages/SimpleForm";
import { Staff, StaffProfile } from "../pages/Staff";
import { nav, pageMeta, publicPages } from "./navigation";

function Screen({ page, go }) {
  if (page === "orders") return <Orders go={go} />;
  if (page === "order-new") return <OrderForm go={go} />;
  if (page === "order-detail") return <OrderDetail go={go} />;
  if (page === "customers") return <Customers go={go} />;
  if (page === "customer-new") return <SimpleForm kind="customer" go={go} />;
  if (page === "customer-profile") return <CustomerProfile go={go} />;
  if (page === "measurements") return <Measurements go={go} />;
  if (page === "measurement-new") return <MeasurementForm go={go} />;
  if (page === "measurement-profile") return <MeasurementProfile go={go} />;
  if (page === "staff") return <Staff go={go} />;
  if (page === "staff-new") return <SimpleForm kind="staff" go={go} />;
  if (page === "staff-profile") return <StaffProfile go={go} />;
  if (page === "inventory") return <Inventory go={go} />;
  if (page === "inventory-new") return <SimpleForm kind="inventory" go={go} />;
  if (page === "inventory-detail") return <InventoryDetail />;
  if (page === "payments") return <Payments go={go} />;
  if (page === "payment-new") return <PaymentForm go={go} />;
  if (page === "invoice") return <Invoice />;
  if (page === "calendar") return <Calendar go={go} />;
  if (page === "deliveries") return <Deliveries go={go} />;
  if (page === "reports") return <Reports />;
  if (page === "notifications") return <Notifications go={go} />;
  if (page === "settings") return <Settings />;
  return null;
}

export function AppRouter() {
  const { page, go } = useHashRoute();

  if (page === "landing" || page === "features" || page === "how" || page === "pricing")
    return <Landing go={go} />;
  if (page === "signup" || page === "login" || page === "forgot")
    return <AuthPage mode={page} go={go} />;
  if (page === "about") return <About go={go} />;
  if (page === "contact") return <Contact go={go} />;
  if (page === "not-found") return <NotFound go={go} />;
  if (page === "empty") return <EmptyStates go={go} />;
  if (
    !publicPages.includes(page) &&
    ![...nav.map((n) => n[0]), ...Object.keys(pageMeta)].includes(page)
  ) {
    return <NotFound go={go} />;
  }

  const meta = pageMeta[page] || ["Overview", ""];
  return (
    <AppShell page={page} go={go}>
      {page === "overview" ? (
        <Overview go={go} />
      ) : (
        <>
          <PageHeader title={meta[0]} subtitle={meta[1]} page={page} go={go} />
          <Screen page={page} go={go} />
        </>
      )}
    </AppShell>
  );
}
