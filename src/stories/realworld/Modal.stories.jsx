import { useState } from "react";
import { Modal } from "../../components/feedback/Modal";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default {
  title: "RealWorld/Feedback/Modal",
  component: Modal,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};

export const Basic = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          title="Edit profile"
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Save</Button>
            </>
          }
        >
          <div className="rw-stack">
            <Input label="Name" placeholder="Jane Doe" />
            <Input label="Email" placeholder="jane@company.com" />
          </div>
        </Modal>
      </>
    );
  },
};


