import { Badge } from "../../components/ui/Badge";
import { Table } from "../../components/ui/Table";

export default {
  title: "RealWorld/UI/Table",
  component: Table,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};

export const Basic = {
  render: () => (
    <Table
      columns={[
        { key: "id", header: "ID" },
        { key: "name", header: "Name" },
        { key: "status", header: "Status", cell: (r) => <Badge tone={r.tone}>{r.status}</Badge> },
      ]}
      rows={[
        { id: "t-1", name: "Import customers", status: "Done", tone: "success" },
        { id: "t-2", name: "Generate invoices", status: "In progress", tone: "info" },
        { id: "t-3", name: "Sync warehouse", status: "Blocked", tone: "danger" },
      ]}
    />
  ),
};

export const Empty = { args: { columns: [{ key: "id", header: "ID" }], rows: [], empty: "Nothing here yet." } };


