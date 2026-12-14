import { Icon } from "./Icon";

export function Button({ children, variant = "primary", icon, onClick, type = "button" }) {
  return (
    <button type={type} className={`btn ${variant}`} onClick={onClick}>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  );
}
