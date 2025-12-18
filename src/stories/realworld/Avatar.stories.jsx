import { Avatar } from "../../components/ui/Avatar";

export default {
  title: "RealWorld/UI/Avatar",
  component: Avatar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};

export const Initials = { args: { name: "Jane Doe", size: 44 } };

export const Sizes = {
  render: () => (
    <div className="rw-row">
      <Avatar name="Jane Doe" size={28} />
      <Avatar name="Jane Doe" size={36} />
      <Avatar name="Jane Doe" size={52} />
    </div>
  ),
};


