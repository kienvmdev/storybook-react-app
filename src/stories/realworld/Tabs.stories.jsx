import { useState } from "react";
import { Tabs } from "../../components/ui/Tabs";

export default {
  title: "RealWorld/UI/Tabs",
  component: Tabs,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};

export const Controlled = {
  render: () => {
    const [value, setValue] = useState("overview");
    return (
      <div className="rw-stack">
        <Tabs
          value={value}
          onChange={setValue}
          items={[
            { value: "overview", label: "Overview" },
            { value: "activity", label: "Activity" },
            { value: "settings", label: "Settings" },
          ]}
        />
        <div className="rw-muted">Selected: {value}</div>
      </div>
    );
  },
};


