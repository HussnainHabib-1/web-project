import { Icon } from "./Icon";

export function Stat({ icon, label, value, change, tone = "green" }) {
  return (
    <article className="stat">
      <div className={`stat-icon ${tone}`}>
        <Icon name={icon} />
      </div>
      <span>
        <small>{label}</small>
        <b>{value}</b>
      </span>
      <em className={tone}>{change}</em>
    </article>
  );
}

export function Card({ title, action, children, className = "" }) {
  return (
    <section className={`card ${className}`}>
      <div className="card-head">
        <h3>{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

export function SelectMini({ label }) {
  return <button className="select-mini">{label}⌄</button>;
}

export function InfoGrid({ items }) {
  return (
    <div className="info-grid">
      {items.map((x) => (
        <span key={x[0]}>
          <small>{x[0]}</small>
          <b>{x[1]}</b>
        </span>
      ))}
    </div>
  );
}

export function Tabs({ labels }) {
  return (
    <div className="tabs">
      {labels.map((x, i) => (
        <button className={i === 0 ? "active" : ""} key={x}>
          {x}
        </button>
      ))}
    </div>
  );
}

export function FilterBar({
  placeholder = "Search by name, ID or phone…",
  filters = ["All statuses", "Garment type", "Assigned tailor", "Date"],
}) {
  return (
    <div className="filter-bar">
      <div className="search input-search">
        <Icon name="search" />
        <input placeholder={placeholder} />
      </div>
      {filters.map((f) => (
        <SelectMini key={f} label={f} />
      ))}
    </div>
  );
}

export function Pagination() {
  return (
    <div className="pagination">
      <span>Showing 1–5 of 248 orders</span>
      <div>
        <button>←</button>
        <button className="active">1</button>
        <button>2</button>
        <button>3</button>
        <button>…</button>
        <button>50</button>
        <button>→</button>
      </div>
    </div>
  );
}
