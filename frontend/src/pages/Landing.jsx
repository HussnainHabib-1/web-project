import { useEffect } from "react";
import { IMG_SEWING, IMG_STUDIO } from "../assets/media";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { MiniBars } from "../components/Charts";
import { DashboardPreview } from "../components/DashboardPreview";
import { Icon } from "../components/Icon";
import { Logo } from "../components/Logo";
import { PublicHeader } from "../components/PublicHeader";
import { openLandingSection } from "../utils/helpers";

export function Landing({ go }) {
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (hash === "features" || hash === "how" || hash === "pricing") {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }, []);

  const features = [
    [
      "orders",
      "Smart Order Management",
      "From first fitting to final delivery, every detail stays visible.",
    ],
    [
      "measure",
      "Digital Measurements",
      "Versioned profiles replace paper books and repeat measuring.",
    ],
    [
      "staff",
      "Tailor & Staff",
      "Balance workloads and assign every order to the right craftsperson.",
    ],
    [
      "wallet",
      "Payment Tracking",
      "Track advances, balances and polished invoices without spreadsheets.",
    ],
    [
      "box",
      "Inventory Control",
      "Know what is in stock and receive alerts before essentials run out.",
    ],
    [
      "calendar",
      "Delivery Scheduling",
      "Plan fittings, pickups and deliveries on one shared calendar.",
    ],
  ];
  return (
    <div className="public-page">
      <PublicHeader go={go} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">THE OPERATING SYSTEM FOR MODERN TAILORS</span>
            <h1>
              Your tailoring business, <em>perfectly in sync.</em>
            </h1>
            <p>
              Manage customers, measurements, orders, payments, and deliveries — all from one
              beautifully simple platform.
            </p>
            <div className="button-row">
              <Button onClick={() => go("signup")} icon="arrow">
                Start free
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore features
              </Button>
            </div>
            <div className="hero-proof">
              <span className="avatar-stack">
                <Avatar name="A R" size="sm" />
                <Avatar name="S H" size="sm" />
                <Avatar name="M K" size="sm" />
              </span>
              <span>
                <b>500+ studios</b> run smoothly with Stitch Flow
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <img src={IMG_STUDIO} alt="Professional tailor at work in a bright sewing studio" />
            <div className="floating-card orders-float">
              <span className="float-icon">
                <Icon name="orders" />
              </span>
              <span>
                <small>Total orders</small>
                <b>248</b>
              </span>
              <Badge tone="green">+12.5%</Badge>
            </div>
            <div className="floating-card revenue-float">
              <div>
                <small>Monthly revenue</small>
                <strong>Rs. 485,000</strong>
              </div>
              <MiniBars />
            </div>
          </div>
        </section>
        <section className="trust">
          <span>Trusted by modern ateliers, boutiques, and tailoring studios</span>
          <div>
            <b>THREAD & FORM</b>
            <b>MAISON NOOR</b>
            <b>THE CUT ROOM</b>
            <b>ATELIER 28</b>
          </div>
        </section>
        <section className="section features" id="features">
          <div className="section-head">
            <span className="eyebrow">EVERYTHING IN ONE PLACE</span>
            <h2>
              Craft exceptional garments.
              <br />
              <em>We’ll organize the rest.</em>
            </h2>
            <p>Purpose-built tools for the real rhythm of a tailoring business.</p>
          </div>
          <div className="feature-grid">
            {features.map(([icon, title, text], i) => (
              <article className={i === 0 ? "featured" : ""} key={title}>
                <span className="feature-icon">
                  <Icon name={icon} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <button onClick={() => openLandingSection(go, "how")}>
                  Learn more <Icon name="arrow" size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="section how" id="how">
          <div className="studio-photo">
            <img src={IMG_SEWING} alt="Tailor using a sewing machine" />
            <div className="photo-note">
              <Icon name="check" />
              <span>
                <b>Ready for pickup</b>
                <small>Order ST-2026-0248 was completed</small>
              </span>
            </div>
          </div>
          <div className="how-copy">
            <span className="eyebrow">SIMPLE BY DESIGN</span>
            <h2>
              Three steps to a calmer, <em>more profitable studio.</em>
            </h2>
            {[
              ["01", "Add your customer", "Create a complete profile in seconds."],
              ["02", "Measure & create the order", "Save measurements once and reuse them."],
              ["03", "Stitch, track & deliver", "Keep everyone aligned until handoff."],
            ].map((s, i) => (
              <div className={`step ${i === 0 ? "active" : ""}`} key={s[0]}>
                <b>{s[0]}</b>
                <span>
                  <strong>{s[1]}</strong>
                  <small>{s[2]}</small>
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="section dashboard-showcase">
          <div className="section-head light">
            <span className="eyebrow">ONE BEAUTIFUL WORKSPACE</span>
            <h2>
              Your entire studio,
              <br />
              <em>at a glance.</em>
            </h2>
            <p>
              Make confident decisions with a real-time view of orders, revenue, staff, and
              deliveries.
            </p>
          </div>
          <div className="browser-mock">
            <div className="browser-bar">
              <i />
              <i />
              <i />
              <span>app.stitchflow.co/overview</span>
            </div>
            <DashboardPreview />
          </div>
        </section>
        <section className="section testimonials">
          <div className="section-head">
            <span className="eyebrow">LOVED BY CRAFTSPEOPLE</span>
            <h2>
              Less admin. <em>More artistry.</em>
            </h2>
          </div>
          <div className="quote-grid">
            {[
              [
                "“We finally stopped asking each other where an order was. Stitch Flow paid for itself in the first month.”",
                "Sana Hussain",
                "Founder, Maison Noor",
              ],
              [
                "“Measurements, balances, delivery dates—it is all in one place. My team adopted it in a day.”",
                "Bilal Qureshi",
                "Owner, The Cut Room",
              ],
              [
                "“Our missed deliveries dropped to zero and customers notice the difference in our service.”",
                "Meher Ali",
                "Creative Director, Atelier 28",
              ],
            ].map((q) => (
              <article key={q[1]}>
                <div className="stars">★★★★★</div>
                <p>{q[0]}</p>
                <div className="quote-person">
                  <Avatar name={q[1]} />
                  <span>
                    <b>{q[1]}</b>
                    <small>{q[2]}</small>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section pricing" id="pricing">
          <div className="section-head">
            <span className="eyebrow">SIMPLE PRICING</span>
            <h2>
              Built to grow <em>with your studio.</em>
            </h2>
          </div>
          <div className="price-grid">
            {[
              ["Starter", "Rs. 2,500", "For independent tailors", "100 orders / month"],
              ["Professional", "Rs. 5,900", "For growing studios", "Unlimited orders"],
              ["Business", "Custom", "For multi-branch businesses", "Multiple locations"],
            ].map((x, i) => (
              <article className={i === 1 ? "popular" : ""} key={x[0]}>
                {i === 1 && <span className="popular-label">MOST POPULAR</span>}
                <h3>{x[0]}</h3>
                <p>{x[2]}</p>
                <strong>
                  {x[1]}
                  {i < 2 && <small>/month</small>}
                </strong>
                <Button variant={i === 1 ? "primary" : "secondary"} onClick={() => go("signup")}>
                  Start 14-day free trial
                </Button>
                <ul>
                  <li>
                    <Icon name="check" />
                    {x[3]}
                  </li>
                  <li>
                    <Icon name="check" />
                    Customer & measurement profiles
                  </li>
                  <li>
                    <Icon name="check" />
                    Invoices and payments
                  </li>
                  <li>
                    <Icon name="check" />
                    Email support
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="cta">
          <span>
            <small>YOUR BEST WORK STARTS HERE</small>
            <h2>
              Ready to put your studio
              <br />
              in perfect order?
            </h2>
          </span>
          <Button onClick={() => go("signup")} icon="arrow">
            Start your free trial
          </Button>
        </section>
      </main>
      <footer>
        <Logo light />
        <p>Thoughtfully built for the people who make every stitch count.</p>
        <div className="footer-links">
          <span>
            <b>Product</b>
            <button onClick={() => openLandingSection(go, "features")}>Features</button>
            <button onClick={() => openLandingSection(go, "pricing")}>Pricing</button>
            <button onClick={() => go("login")}>Login</button>
          </span>
          <span>
            <b>Company</b>
            <button onClick={() => go("about")}>About</button>
            <button onClick={() => go("contact")}>Contact</button>
            <a>Privacy</a>
          </span>
          <span>
            <b>Support</b>
            <a>Help center</a>
            <a>Terms</a>
            <a>Status</a>
          </span>
        </div>
        <div className="footer-bottom">
          © 2026 Stitch Flow. Crafted with care for craftspeople.
          <span>Instagram · LinkedIn · Facebook</span>
        </div>
      </footer>
    </div>
  );
}
