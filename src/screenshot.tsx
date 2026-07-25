import { Action, ActionPanel, Icon, List, closeMainWindow, showToast, Toast } from "@vicinae/api";
import { exec } from "child_process";

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

const screenshotOptions = [
  {
    id: "region",
    title: "Select Region",
    subtitle: "Capture a selected area",
    icon: Icon.Crop,
    cmd: "grim -g \"$(slurp)\""
  },
  {
    id: "monitor",
    title: "Full Monitor",
    subtitle: "Capture the entire screen",
    icon: Icon.Monitor,
    cmd: "grim"
  },
  {
    id: "window",
    title: "Active Window",
    subtitle: "Capture the focused window",
    icon: Icon.Window,
    cmd: "grim -g \"$(slurp)\""
  },
  {
    id: "clipboard",
    title: "Region to Clipboard",
    subtitle: "Copy selected area to clipboard without saving",
    icon: Icon.Clipboard,
    cmd: "grim -g \"$(slurp)\" - | wl-copy"
  },
];

export default function Screenshot() {
  const run = async (opt: typeof screenshotOptions[0]) => {
    try {
      await closeMainWindow();
      await sleep(300);
      exec(`nohup sh -c '${opt.cmd}' > /dev/null 2>&1 &`);
      await showToast(Toast.Style.Success, opt.title, "Screenshot taken");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "unknown error";
      await showToast(Toast.Style.Failure, opt.title, msg);
    }
  };

  return (
    <List searchBarPlaceholder="Select screenshot type...">
      {screenshotOptions.map((opt) => (
        <List.Item
          key={opt.id}
          title={opt.title}
          subtitle={opt.subtitle}
          icon={opt.icon}
          actions={
            <ActionPanel>
              <Action title="Capture" icon={Icon.Camera} onAction={() => run(opt)} />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
