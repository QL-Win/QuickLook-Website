---
title: Features Overview
description: QuickLook brings powerful file preview capabilities to Windows with an intuitive interface and extensive format support.
---

# Features Overview

QuickLook brings powerful file preview capabilities to Windows with an intuitive interface and extensive format support.

## Core Features

### Instant Preview

Press the spacebar to instantly preview files without opening them. QuickLook appears in milliseconds, making file browsing incredibly fast.

**Key Benefits:**

- Zero wait time — previews appear instantly
- No application launching overhead
- Minimal system resource usage
- Smooth animations and transitions

### Beautiful Interface

Clean, modern interface that matches Windows design language while providing powerful preview capabilities.

- Adapts to light and dark Windows theme
- HiDPI and 4K display support
- Multi-monitor aware with per-display DPI scaling
- Resizable, draggable preview window

### Advanced File Support

Comprehensive support for virtually every file type you'll encounter.

<FeatureGrid />

## Advanced Features

### Zoom & Navigation

- **Zoom images in/out** with `Scroll` (hold `Ctrl` to zoom PDFs)
- **Reset zoom** with `Ctrl 0`
- **Full screen** with `F11`
- **Navigate images** in the same folder with `←` `→`
- **Navigate PDF pages** with `↓` `↑` or `PgDn` `PgUp`
- **Jump to the start or end** with `Home` `End`
- **Rotate or pan 3D models** with left-click drag (rotate) or middle-click drag (pan)

### Keyboard Shortcuts

<ShortcutRow />

### Plugin System

QuickLook's open plugin architecture lets the community extend preview support to any file type. Plugins install with a double-click and appear instantly.

<LearnMore :links="[{ text: 'Browse the Plugin Gallery', href: '/features/plugins', icon: 'puzzle' }]" />

## Upcoming Features

::: info In Development
The community is actively working on new features. Check the [GitHub Discussions](https://github.com/QL-Win/QuickLook/discussions) for roadmap updates.
:::

- Enhanced video player controls
- Preview from the Desktop
- Improved Office document fidelity

## Feature Comparison

| Feature               | QuickLook | Windows Preview Pane |
| --------------------- | --------- | -------------------- |
| Instant popup preview | ✅        | ❌                   |
| Video playback        | ✅        | ❌                   |
| Audio playback        | ✅        | ❌                   |
| PDF multi-page        | ✅        | Limited              |
| Code syntax highlight | ✅        | ❌                   |
| 3D model viewer       | ✅        | ❌                   |
| Plugin ecosystem      | ✅        | ❌                   |
| Full screen mode      | ✅        | ❌                   |
| Open source           | ✅        | ❌                   |
| Free                  | ✅        | ✅                   |

## Learn More

<LearnMore :links="[
  { text: 'Supported File Formats', href: '/features/file-support', icon: 'file' },
  { text: 'Plugins', href: '/features/plugins', icon: 'puzzle' },
  { text: 'Keyboard Shortcuts', href: '/guide/quick-start#keyboard-controls', icon: 'keyboard' },
]" />
