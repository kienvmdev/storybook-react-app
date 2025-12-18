import { useState } from "react";
import PropTypes from "prop-types";
import { Card } from "../components/layout/Card";
import { Tabs } from "../components/ui/Tabs";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/feedback/ToastProvider";

export function SettingsPage({ initial }) {
  const [tab, setTab] = useState("profile");
  const [company, setCompany] = useState(initial.company);
  const [timezone, setTimezone] = useState(initial.timezone);
  const toast = useToast();

  return (
    <div className="rw-container">
      <Card title="Settings" subtitle="Configure your workspace">
        <div className="rw-stack">
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { value: "profile", label: "Profile" },
              { value: "billing", label: "Billing" },
              { value: "security", label: "Security" },
            ]}
          />

          {tab === "profile" ? (
            <div className="rw-stack">
              <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
              <Input label="Timezone" value={timezone} onChange={(e) => setTimezone(e.target.value)} />
              <Button
                onClick={() =>
                  toast.push({ tone: "success", title: "Saved", message: "Your settings were updated." })
                }
              >
                Save changes
              </Button>
            </div>
          ) : null}

          {tab === "billing" ? (
            <div className="rw-stack">
              <div className="rw-muted">Billing is mocked in this demo.</div>
              <Button
                variant="secondary"
                onClick={() => toast.push({ tone: "info", title: "Billing", message: "Opened billing portal." })}
              >
                Open billing portal
              </Button>
            </div>
          ) : null}

          {tab === "security" ? (
            <div className="rw-stack">
              <div className="rw-muted">Rotate keys / reset password / 2FA flows go here.</div>
              <Button
                variant="danger"
                onClick={() => toast.push({ tone: "warning", title: "Security", message: "Password reset email sent." })}
              >
                Send password reset
              </Button>
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
}

SettingsPage.propTypes = {
  initial: PropTypes.shape({
    company: PropTypes.string,
    timezone: PropTypes.string,
  }),
};

SettingsPage.defaultProps = {
  initial: { company: "Acme Inc.", timezone: "Asia/Ho_Chi_Minh" },
};


