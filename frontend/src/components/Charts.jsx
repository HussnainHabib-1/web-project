export function MiniBars() {
  return (
    <div className="mini-bars">
      {[28, 46, 38, 62, 49, 76, 68, 92].map((h, i) => (
        <i key={i} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

export function LargeBars({ labels = false }) {
  const vals = [42, 56, 48, 69, 61, 84, 72, 90, 78, 96, 88, 100];
  return (
    <div className="chart-wrap">
      <div className="grid-lines">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="large-bars">
        {vals.map((v, i) => (
          <span key={i}>
            <i style={{ height: `${v}%` }} className={i === 9 ? "highlight" : ""} />
            {labels && (
              <small>
                {
                  [
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                    "Jan",
                    "Feb",
                  ][i]
                }
              </small>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Donut() {
  return (
    <div className="donut-wrap">
      <div className="donut">
        <span>
          <b>248</b>
          <small>Total orders</small>
        </span>
      </div>
    </div>
  );
}
