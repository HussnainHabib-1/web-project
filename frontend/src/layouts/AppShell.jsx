import { useState } from "react";
import { Avatar } from "../components/Avatar";
import { Icon } from "../components/Icon";
import { Logo } from "../components/Logo";
import { nav } from "../routes/navigation";

export function AppShell({ page, go, children }) {
  const [drawer, setDrawer] = useState(false);
  const active = page.startsWith("order")
    ? "orders"
    : page.startsWith("customer")
      ? "customers"
      : page.startsWith("measurement")
        ? "measurements"
        : page.startsWith("staff")
          ? "staff"
          : page.startsWith("inventory")
            ? "inventory"
            : page.startsWith("payment") || page === "invoice"
              ? "payments"
              : page;
  return (
    <div className="app-shell">
      <aside className={`sidebar ${drawer ? "open" : ""}`}>
        <div className="side-top">
          <Logo light />
          <button className="side-close" onClick={() => setDrawer(false)}>
            <Icon name="close" />
          </button>
        </div>
        <nav>
          {nav.map((n) => (
            <button
              className={active === n[0] ? "active" : ""}
              key={n[0]}
              onClick={() => {
                go(n[0]);
                setDrawer(false);
              }}
            >
              <Icon name={n[2]} />
              <span>{n[1]}</span>
              {n[0] === "orders" && <b>32</b>}
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <button>
            <span className="help-icon">?</span>Help & Support
          </button>
          <div className="side-profile">
            <Avatar name="Ahmed Khan" size="sm" />
            <span>
              <b>Ahmed Khan</b>
              <small>Noor Atelier</small>
            </span>
            <Icon name="more" />
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <button className="drawer-button" onClick={() => setDrawer(true)}>
            <Icon name="menu" />
          </button>
          <div className="search">
            <Icon name="search" />
            <input placeholder="Search orders, customers, measurements…" />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <span className="date">Tuesday, Feb 24</span>
            <button className="icon-button notify" onClick={() => go("notifications")}>
              <Icon name="bell" />
              <i />
            </button>
            <div className="top-profile">
              <Avatar name="Ahmed Khan" size="sm" />
              <span>
                <b>Ahmed Khan</b>
                <small>Owner</small>
              </span>
              <Icon name="chevron" size={14} />
            </div>
          </div>
        </header>
        <main className="page-content">{children}</main>
      </div>
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
    </div>
  );
}
