import { Badge } from "../../components/ui/Badge";

export default {
  title: "RealWorld/UI/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};

export const Tones = {
  render: () => (
    <div className="rw-row">
      <Badge>neutral</Badge>
      <Badge tone="info">info</Badge>
      <Badge tone="success">success</Badge>
      <Badge tone="warning">warning</Badge>
      <Badge tone="danger">danger</Badge>
    </div>
  ),
};


