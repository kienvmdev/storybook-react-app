import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Card } from "../components/layout/Card";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Table } from "../components/ui/Table";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/feedback/ToastProvider";

function toneForUserStatus(s) {
  if (s === "Active") return "success";
  if (s === "Invited") return "info";
  if (s === "Suspended") return "danger";
  return "neutral";
}

export function UsersPage({ users }) {
  const [query, setQuery] = useState("");
  const toast = useToast();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [users, query]);

  return (
    <div className="rw-container">
      <Card
        title="Users"
        subtitle="Manage roles and access"
        actions={
          <Button
            variant="secondary"
            onClick={() => toast.push({ tone: "success", title: "Invite sent", message: "User invited successfully." })}
          >
            Invite user
          </Button>
        }
      >
        <div className="rw-stack">
          <Input label="Search" placeholder="Search by name or email…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Table
            columns={[
              {
                key: "user",
                header: "User",
                cell: (r) => (
                  <div className="rw-row" style={{ gap: 10 }}>
                    <Avatar name={r.name} size={34} />
                    <div style={{ display: "grid" }}>
                      <div style={{ fontWeight: 900 }}>{r.name}</div>
                      <div className="rw-muted" style={{ fontSize: 13 }}>
                        {r.email}
                      </div>
                    </div>
                  </div>
                ),
              },
              { key: "role", header: "Role" },
              { key: "status", header: "Status", cell: (r) => <Badge tone={toneForUserStatus(r.status)}>{r.status}</Badge> },
              {
                key: "actions",
                header: "Actions",
                cell: (r) => (
                  <div className="rw-row" style={{ justifyContent: "flex-end" }}>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast.push({ tone: "info", title: "User", message: `Selected ${r.name}` })}
                    >
                      View
                    </Button>
                  </div>
                ),
              },
            ]}
            rows={filtered}
            keyField="id"
            empty="No users found."
          />
        </div>
      </Card>
    </div>
  );
}

UsersPage.propTypes = {
  users: PropTypes.arrayOf(PropTypes.object).isRequired,
};


