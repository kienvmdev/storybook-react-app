import { useMemo, useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/layout/Card";

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("demo@company.com");
  const [password, setPassword] = useState("password");
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  const errors = useMemo(() => {
    const next = {};
    if (!email.includes("@")) next.email = "Please enter a valid email address";
    if (password.length < 6) next.password = "Password must be at least 6 characters";
    return next;
  }, [email, password]);

  const canSubmit = Object.keys(errors).length === 0 && !submitting;

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!canSubmit) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    onLogin?.({ email });
  }

  return (
    <div className="rw-container" style={{ maxWidth: 520 }}>
      <Card
        title="Sign in"
        subtitle="Use your company account to continue"
        footer={<span className="rw-muted">Tip: try `demo@company.com`</span>}
      >
        <form className="rw-stack" onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            error={touched.email ? errors.email : undefined}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            error={touched.password ? errors.password : undefined}
          />
          <div className="rw-row" style={{ justifyContent: "space-between" }}>
            <label className="rw-muted" style={{ fontSize: 13 }}>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <a className="rw-muted" href="#" onClick={(e) => e.preventDefault()}>
              Forgot password?
            </a>
          </div>
          <Button type="submit" isLoading={submitting} disabled={!canSubmit}>
            Sign in
          </Button>
        </form>
      </Card>
    </div>
  );
}


