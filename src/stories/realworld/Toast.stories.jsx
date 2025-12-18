import { Button } from "../../components/ui/Button";
import { ToastProvider, useToast } from "../../components/feedback/ToastProvider";

function Demo() {
  const toast = useToast();
  return (
    <div className="rw-row">
      <Button onClick={() => toast.push({ tone: "success", title: "Saved", message: "Changes were saved." })}>
        Success
      </Button>
      <Button onClick={() => toast.push({ tone: "info", title: "Heads up", message: "Sync started…" })}>
        Info
      </Button>
      <Button onClick={() => toast.push({ tone: "warning", title: "Warning", message: "Low inventory." })}>
        Warning
      </Button>
      <Button onClick={() => toast.push({ tone: "danger", title: "Error", message: "Something went wrong." })}>
        Error
      </Button>
    </div>
  );
}

export default {
  title: "RealWorld/Feedback/Toast",
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
};


