import { IMG_THREADS } from "../assets/media";
import { Button } from "../components/Button";
import { PublicHeader } from "../components/PublicHeader";

export function About({ go }) {
  return (
    <div className="public-page inner-public">
      <PublicHeader go={go} />
      <section className="about-hero">
        <span className="eyebrow">OUR STORY</span>
        <h1>
          Built for the people who
          <br />
          <em>turn fabric into identity.</em>
        </h1>
        <p>
          Stitch Flow exists to help tailoring businesses spend less time chasing paperwork and more
          time creating exceptional work.
        </p>
      </section>
      <section className="story section">
        <div>
          <span className="eyebrow">WHY WE EXIST</span>
          <h2>
            Traditional craft deserves <em>modern tools.</em>
          </h2>
          <p>
            We saw talented studio owners losing hours to paper registers, scattered WhatsApp
            threads and spreadsheets that never quite stayed current.
          </p>
          <p>
            So we built a calm, connected workspace shaped around how tailoring businesses actually
            operate—from the first measurement to the final handoff.
          </p>
        </div>
        <img src={IMG_THREADS} alt="Colorful thread spools and tailoring scissors" />
      </section>
      <section className="values section">
        {[
          [
            "Clarity over complexity",
            "Every screen is designed to help you act quickly and confidently.",
          ],
          ["Craft at the center", "Technology should support the work, never get in its way."],
          ["Built for real studios", "We listen to owners, tailors, cutters and reception teams."],
        ].map((x, i) => (
          <article key={x[0]}>
            <b>0{i + 1}</b>
            <h3>{x[0]}</h3>
            <p>{x[1]}</p>
          </article>
        ))}
      </section>
      <section className="cta">
        <span>
          <small>JOIN THE NEXT CHAPTER</small>
          <h2>Bring calm to your craft.</h2>
        </span>
        <Button onClick={() => go("signup")}>Start your free trial</Button>
      </section>
    </div>
  );
}
