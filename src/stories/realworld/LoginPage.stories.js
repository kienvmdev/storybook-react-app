import { within, userEvent, expect } from "@storybook/test";
import { LoginPage } from "../../pages/LoginPage";

export default {
  title: "RealWorld/Pages/LoginPage",
  component: LoginPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  argTypes: {
    onLogin: { action: "onLogin" },
  },
};

export const Default = {};

export const InvalidEmail = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const email = canvas.getByLabelText("Email");
    await userEvent.clear(email);
    await userEvent.type(email, "invalid");
    await userEvent.tab();
    await expect(canvas.getByText("Please enter a valid email address")).toBeInTheDocument();
  },
};


