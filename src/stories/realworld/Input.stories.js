import { Input } from "../../components/ui/Input";

export default {
  title: "RealWorld/UI/Input",
  component: Input,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};

export const Basic = {
  args: {
    label: "Email",
    name: "email",
    placeholder: "you@company.com",
    hint: "We’ll never share your email.",
  },
};

export const WithAddons = {
  args: {
    label: "Price",
    name: "price",
    placeholder: "0.00",
    leftAddon: "$",
    rightAddon: "USD",
  },
};

export const Error = {
  args: {
    label: "Username",
    name: "username",
    placeholder: "min 3 chars",
    error: "Username must be at least 3 characters",
  },
};


