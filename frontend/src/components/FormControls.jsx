import { Icon } from "./Icon";

export function Field({ label, placeholder, type = "text", value }) {
  return (
    <label className="field">
      {label}
      <input type={type} placeholder={placeholder} defaultValue={value} />
    </label>
  );
}

export function Select({ label, options, value }) {
  return (
    <label className="field">
      {label}
      <select defaultValue={value}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function Textarea({ label, placeholder }) {
  return (
    <label className="field">
      {label}
      <textarea placeholder={placeholder} />
    </label>
  );
}

export function Upload({ label }) {
  return (
    <label className="upload">
      <input type="file" />
      <span>
        <Icon name="plus" />
      </span>
      <b>{label}</b>
      <small>PNG or JPG up to 10 MB</small>
    </label>
  );
}
