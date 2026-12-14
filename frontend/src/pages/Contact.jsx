import { Button } from "../components/Button";
import { Field, Textarea } from "../components/FormControls";
import { PublicHeader } from "../components/PublicHeader";

export function Contact({ go }) {
  return (
    <div className="public-page inner-public">
      <PublicHeader go={go} />
      <section className="contact-page">
        <div>
          <span className="eyebrow">LET’S TALK</span>
          <h1>
            We’d love to
            <br />
            <em>hear from you.</em>
          </h1>
          <p>
            Have a question, need help, or want to see Stitch Flow in action? Our team is ready.
          </p>
          <div className="contact-details">
            <span>
              <small>EMAIL US</small>
              <b>hello@stitchflow.co</b>
            </span>
            <span>
              <small>CALL US</small>
              <b>+92 42 3578 0091</b>
            </span>
            <span>
              <small>SUPPORT HOURS</small>
              <b>Mon–Sat, 9 AM–7 PM PKT</b>
            </span>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            go("landing");
          }}
        >
          <div className="field-row">
            <Field label="Your name" placeholder="Ahmed Khan" />
            <Field label="Email address" placeholder="you@studio.com" />
          </div>
          <Field label="Subject" placeholder="How can we help?" />
          <Textarea label="Message" placeholder="Tell us a little more…" />
          <Button type="submit">Send message</Button>
        </form>
      </section>
    </div>
  );
}
