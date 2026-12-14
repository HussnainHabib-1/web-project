import { getStatusTone } from "../utils/helpers";

export function Badge({ children, tone = "green" }) {
  return (
    <span className={`badge ${tone}`}>
      <i />
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  return <Badge tone={getStatusTone(status)}>{status}</Badge>;
}
