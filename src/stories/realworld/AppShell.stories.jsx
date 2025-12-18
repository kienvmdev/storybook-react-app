import { useState } from "react";
import { AppShell } from "../../components/layout/AppShell";
import { Avatar } from "../../components/ui/Avatar";
import { ToastProvider } from "../../components/feedback/ToastProvider";
import { DashboardPage } from "../../pages/DashboardPage";
import { ProductsPage } from "../../pages/ProductsPage";
import { UsersPage } from "../../pages/UsersPage";
import { SettingsPage } from "../../pages/SettingsPage";
import { products } from "../../mocks/products";
import { users } from "../../mocks/users";

const nav = [
  { key: "dashboard", label: "Dashboard", icon: "📊" },
  { key: "products", label: "Products", icon: "📦" },
  { key: "users", label: "Users", icon: "👤" },
  { key: "settings", label: "Settings", icon: "⚙️" },
];

function Screen({ active }) {
  if (active === "products") return <ProductsPage products={products} />;
  if (active === "users") return <UsersPage users={users} />;
  if (active === "settings") return <SettingsPage />;
  return (
    <DashboardPage
      kpis={[
        { label: "Revenue", value: "$12,480", sub: "+8.2% vs last week" },
        { label: "Orders", value: "1,284", sub: "+3.1%" },
        { label: "Active users", value: "8,992", sub: "Last 24h" },
        { label: "Churn", value: "1.8%", sub: "Monthly" },
      ]}
      recent={[
        { id: "e-1", time: "09:12", actor: "Billing", action: "Invoice paid", status: "OK", tone: "success" },
        { id: "e-2", time: "10:05", actor: "Warehouse", action: "Stock low", status: "Warn", tone: "warning" },
        { id: "e-3", time: "11:40", actor: "Auth", action: "Failed login", status: "Blocked", tone: "danger" },
      ]}
    />
  );
}

export default {
  title: "RealWorld/Layout/AppShell",
  component: AppShell,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  render: () => {
    const [active, setActive] = useState("dashboard");
    return (
      <ToastProvider>
        <AppShell
          brand="Acme Admin"
          navItems={nav}
          active={active}
          onNavigate={setActive}
          userSlot={<Avatar name="Jane Doe" />}
        >
          <Screen active={active} />
        </AppShell>
      </ToastProvider>
    );
  },
};


