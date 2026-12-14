import { useState } from "react";
import { IMG_SEWING } from "../assets/media";
import { Button } from "../components/Button";
import { Field, Select } from "../components/FormControls";
import { Icon } from "../components/Icon";
import { Logo } from "../components/Logo";

export function AuthPage({ mode, go }) {
  const [sent, setSent] = useState(false);
  const [show, setShow] = useState(false);
  const title =
    mode === "signup"
      ? "Create your studio account"
      : mode === "login"
        ? "Welcome back"
        : "Reset your password";
  const submit = (e) => {
    e.preventDefault();
    if (mode === "forgot") setSent(true);
    else if (mode === "signup") go("login");
    else go("overview");
  };
  return (
    <div className="auth-page">
      <div className="auth-photo">
        <img src={IMG_SEWING} alt="Tailor working in a modern studio" />
        <div className="auth-overlay">
          <Logo light />
          <div>
            <span className="eyebrow">CRAFT MEETS CLARITY</span>
            <h1>
              Make every
              <br />
              <em>stitch count.</em>
            </h1>
            <p>
              Spend less time managing paperwork and more time creating garments your customers
              love.
            </p>
          </div>
          <small>Trusted by 500+ tailoring businesses</small>
        </div>
      </div>
      <div className="auth-form-wrap">
        <button className="auth-back" onClick={() => go("landing")}>
          ← Back to home
        </button>
        <div className="auth-form">
          <span className="mobile-auth-logo">
            <Logo />
          </span>
          {sent ? (
            <div className="inbox-state">
              <span>
                <Icon name="check" size={28} />
              </span>
              <h2>Check your inbox</h2>
              <p>
                We sent a password reset link to <b>ahmed@nooratelier.pk</b>. The link expires in 20
                minutes.
              </p>
              <Button onClick={() => go("login")}>Back to login</Button>
            </div>
          ) : (
            <>
              <h2>{title}</h2>
              <p>
                {mode === "signup"
                  ? "Start your 14-day free trial. No credit card required."
                  : mode === "login"
                    ? "Sign in to manage your tailoring business."
                    : "Enter your registered email and we’ll send you a secure reset link."}
              </p>
              <form onSubmit={submit}>
                {mode === "signup" && (
                  <>
                    <div className="field-row">
                      <Field label="Business name" placeholder="Noor Atelier" />
                      <Field label="Owner full name" placeholder="Ahmed Khan" />
                    </div>
                    <div className="field-row">
                      <Field label="Phone number" placeholder="+92 300 1234567" />
                      <Select
                        label="Business type"
                        options={["Tailor Shop", "Boutique", "Fashion Studio"]}
                      />
                    </div>
                  </>
                )}
                <Field label="Email address" type="email" placeholder="you@studio.com" />
                {mode !== "forgot" && (
                  <label className="field">
                    Password{" "}
                    <span className="password-input">
                      <input
                        required
                        type={show ? "text" : "password"}
                        placeholder="At least 8 characters"
                      />
                      <button type="button" onClick={() => setShow(!show)}>
                        {show ? "Hide" : "Show"}
                      </button>
                    </span>
                  </label>
                )}
                {mode === "signup" && (
                  <>
                    <Field label="Business address" placeholder="Gulberg III, Lahore" />
                    <Field label="Confirm password" type="password" placeholder="Repeat password" />
                    <label className="check">
                      <input type="checkbox" required /> I agree to the Terms and Privacy Policy
                    </label>
                  </>
                )}
                {mode === "login" && (
                  <div className="form-options">
                    <label className="check">
                      <input type="checkbox" /> Remember me
                    </label>
                    <button type="button" onClick={() => go("forgot")}>
                      Forgot password?
                    </button>
                  </div>
                )}
                <Button type="submit">
                  {mode === "signup"
                    ? "Create account"
                    : mode === "login"
                      ? "Sign in"
                      : "Send reset link"}
                </Button>
              </form>
              <div className="auth-switch">
                {mode === "signup" ? "Already have an account?" : "New to Stitch Flow?"}{" "}
                <button onClick={() => go(mode === "signup" ? "login" : "signup")}>
                  {mode === "signup" ? "Sign in" : "Create account"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
