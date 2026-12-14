import { Button } from "../components/Button";
import { Logo } from "../components/Logo";

export function NotFound({ go }) {
  return (
    <div className="not-found">
      <Logo />
      <div className="thread-art">
        <span>404</span>
        <i />
      </div>
      <h1>
        Looks like this stitch
        <br />
        <em>came undone!</em>
      </h1>
      <p>The page you’re looking for doesn’t exist or has been moved.</p>
      <div>
        <Button onClick={() => go("overview")}>Back to dashboard</Button>
        <Button variant="secondary" onClick={() => go("landing")}>
          Go home
        </Button>
      </div>
    </div>
  );
}
