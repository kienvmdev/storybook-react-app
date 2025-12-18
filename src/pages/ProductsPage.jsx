import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Card } from "../components/layout/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { Table } from "../components/ui/Table";
import { Modal } from "../components/feedback/Modal";

function toneForStatus(s) {
  if (s === "active") return "success";
  if (s === "paused") return "warning";
  if (s === "draft") return "neutral";
  return "info";
}

export function ProductsPage({ products }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  }, [products, query]);

  return (
    <div className="rw-container">
      <Card
        title="Products"
        subtitle="Manage pricing, inventory, and status"
        actions={
          <div className="rw-row">
            <Button variant="secondary" onClick={() => setOpen(true)}>
              New product
            </Button>
          </div>
        }
      >
        <div className="rw-stack">
          <Input
            label="Search"
            placeholder="Search by name or id…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Table
            columns={[
              { key: "id", header: "ID" },
              { key: "name", header: "Name" },
              { key: "price", header: "Price", cell: (r) => `$${r.price}/mo` },
              { key: "stock", header: "Stock" },
              {
                key: "status",
                header: "Status",
                cell: (r) => <Badge tone={toneForStatus(r.status)}>{r.status}</Badge>,
              },
            ]}
            rows={filtered}
            keyField="id"
            empty="No products match your search."
          />
        </div>
      </Card>

      <Modal
        open={open}
        title="Create product"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Create</Button>
          </>
        }
      >
        <div className="rw-stack">
          <Input label="Name" placeholder="e.g. Pro Plan" />
          <Input label="Price" leftAddon="$" rightAddon="USD" placeholder="29" />
          <Input label="Stock" placeholder="0" />
        </div>
      </Modal>
    </div>
  );
}

ProductsPage.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
};


