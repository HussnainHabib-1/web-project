export function Logo({ light = false }) {
  return (
    <button className="logo" onClick={() => (location.hash = "landing")}>
      <span className={light ? "logo-mark light" : "logo-mark"}>
        <span>SF</span>
      </span>
      <span>
        <b className={light ? "text-white" : ""}>STITCH FLOW</b>
        <small>Tailor Management</small>
      </span>
    </button>
  );
}
