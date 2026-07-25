# Vicinae Grim Screenshot

A [Vicinae](https://vicinae.com) extension for taking screenshots using [grim](https://sr.ht/~emersion/grim/) and [slurp](https://github.com/emersion/slurp).

## Requirements

- `grim` — Wayland screenshot tool
- `slurp` — Wayland region selector
- `wl-clipboard` — for clipboard support

On NixOS:
```nix
environment.systemPackages = with pkgs; [ grim slurp wl-clipboard ];
```

## Commands

| Action | Description |
|---|---|
| Select Region | Capture a selected area with slurp |
| Full Monitor | Capture the entire screen |
| Active Window | Capture the focused window |
| Region to Clipboard | Copy selected area to clipboard without saving |

## Build

```bash
npm install
npm run build
```
