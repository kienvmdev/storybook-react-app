import { DashboardPage } from "../../pages/DashboardPage";

export default {
  title: "RealWorld/Pages/DashboardPage",
  component: DashboardPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
};

export const Default = {
  args: {
    kpis: [
      { label: "Revenue", value: "$12,480", sub: "+8.2% vs last week" },
      { label: "Orders", value: "1,284", sub: "+3.1%" },
      { label: "Active users", value: "8,992", sub: "Last 24h" },
      { label: "Churn", value: "1.8%", sub: "Monthly" },
    ],
    recent: [
      { id: "e-1", time: "09:12", actor: "Billing", action: "Invoice paid", status: "OK", tone: "success" },
      { id: "e-2", time: "10:05", actor: "Warehouse", action: "Stock low", status: "Warn", tone: "warning" },
      { id: "e-3", time: "11:40", actor: "Auth", action: "Failed login", status: "Blocked", tone: "danger" },
    ],
  },
};


