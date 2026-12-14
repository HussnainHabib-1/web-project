import { getInitials } from "../utils/helpers";

export function Avatar({ name, image, size = "md" }) {
  return image ? (
    <img className={`avatar ${size}`} src={image} alt={name} />
  ) : (
    <span className={`avatar initials ${size}`}>{getInitials(name)}</span>
  );
}
