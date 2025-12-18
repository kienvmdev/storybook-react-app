import PropTypes from "prop-types";
import { Card } from "../components/layout/Card";
import { Badge } from "../components/ui/Badge";
import { Table } from "../components/ui/Table";

export function DashboardPage({ kpis, recent }) {
  return (
    <div className="rw-container">
      <div className="rw-stack">
        <div className="rw-row" style={{ justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 1000, fontSize: 18 }}>Dashboard</div>
            <div className="rw-muted">Overview of the last 7 days</div>
          </div>
          <Badge tone="info">Live</Badge>
        </div>

        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
          {kpis.map((k) => (
            <Card key={k.label} title={k.label} subtitle={k.sub}>
              <div style={{ fontSize: 22, fontWeight: 1000 }}>{k.value}</div>
            </Card>
          ))}
        </div>

        <Card title="Recent activity" subtitle="Latest events in your workspace">
          <Table
            columns={[
              { key: "time", header: "Time" },
              { key: "actor", header: "Actor" },
              { key: "action", header: "Action" },
              { key: "status", header: "Status", cell: (r) => <Badge tone={r.tone}>{r.status}</Badge> },
            ]}
            rows={recent}
            keyField="id"
          />
        </Card>
      </div>
    </div>
  );
}

DashboardPage.propTypes = {
  kpis: PropTypes.arrayOf(
    PropTypes.shape({ label: PropTypes.string.isRequired, value: PropTypes.node, sub: PropTypes.string })
  ).isRequired,
  recent: PropTypes.arrayOf(PropTypes.object).isRequired,
};


