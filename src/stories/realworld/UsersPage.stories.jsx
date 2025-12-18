import { ToastProvider } from "../../components/feedback/ToastProvider";
import { UsersPage } from "../../pages/UsersPage";
import { users } from "../../mocks/users";

export default {
  title: "RealWorld/Pages/UsersPage",
  component: UsersPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  render: (args) => (
    <ToastProvider>
      <UsersPage {...args} />
    </ToastProvider>
  ),
};

export const Default = { args: { users } };


