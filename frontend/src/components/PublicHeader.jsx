import { useState } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { openLandingSection } from "../utils/helpers";

export function PublicHeader({ go }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="public-header">
      <Logo />
      <button className="mobile-menu" onClick={() => setOpen(!open)}>
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav className={open ? "open" : ""}>
        <button
          onClick={() => {
            setOpen(false);
            go("landing");
          }}
        >
          Home
        </button>
        <button
          onClick={() => {
            setOpen(false);
            openLandingSection(go, "features");
          }}
        >
          Features
        </button>
        <button
          onClick={() => {
            setOpen(false);
            openLandingSection(go, "how");
          }}
        >
          How It Works
        </button>
        <button
          onClick={() => {
            setOpen(false);
            openLandingSection(go, "pricing");
          }}
        >
          Pricing
        </button>
        <button
          onClick={() => {
            setOpen(false);
            go("about");
          }}
        >
          About
        </button>
        <button
          onClick={() => {
            setOpen(false);
            go("contact");
          }}
        >
          Contact
        </button>
        <Button
          variant="ghost"
          onClick={() => {
            setOpen(false);
            go("login");
          }}
        >
          Log in
        </Button>
        <Button
          onClick={() => {
            setOpen(false);
            go("signup");
          }}
        >
          Get started
        </Button>
      </nav>
    </header>
  );
}
