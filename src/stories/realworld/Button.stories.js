import { Button } from "../../components/ui/Button";

export default {
  title: "RealWorld/UI/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "danger", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    onClick: { action: "clicked" },
  },
};

export const Primary = { args: { children: "Save changes", variant: "primary" } };
export const Secondary = { args: { children: "Cancel", variant: "secondary" } };
export const Danger = { args: { children: "Delete", variant: "danger" } };
export const Ghost = { args: { children: "Learn more", variant: "ghost" } };
export const Loading = { args: { children: "Submitting", variant: "primary", isLoading: true } };
export const Disabled = { args: { children: "Disabled", variant: "primary", disabled: true } };


