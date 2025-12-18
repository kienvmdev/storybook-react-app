import { ToastProvider } from "../../components/feedback/ToastProvider";
import { SettingsPage } from "../../pages/SettingsPage";

export default {
  title: "RealWorld/Pages/SettingsPage",
  component: SettingsPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  render: (args) => (
    <ToastProvider>
      <SettingsPage {...args} />
    </ToastProvider>
  ),
};

export const Default = {};


