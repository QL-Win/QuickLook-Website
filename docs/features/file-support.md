---
title: File Support
description: Complete list of file formats supported by QuickLook natively and via plugins.
---

# File Support

<span class="ql-badge">Features</span>

QuickLook supports **300+ file types natively**, with the plugin ecosystem extending coverage to virtually any format.

## Supported Formats

<FormatTable />

::: info Where this list comes from
The cards above show a few examples from each group, plus how many more are supported. The complete, up-to-date list (including every extension) is the official [SUPPORTED_FORMATS.md](https://github.com/QL-Win/QuickLook/blob/master/SUPPORTED_FORMATS.md). Video and audio support covers most common formats.
:::

## Plugin-Extended Formats

| Plugin           | Formats                                              |
| ---------------- | ---------------------------------------------------- |
| OfficeViewer     | Word, Excel and PowerPoint, without Office installed |
| PdfViewer-Native | `.pdf` (built on WebView2)                           |
| PostScriptViewer | `.ps` `.eps`                                         |
| CADImport        | `.dwg` `.dxf` `.plt` `.cgm`                          |

All plugins are listed on the [Available Plugins](https://github.com/QL-Win/QuickLook/wiki/Available-Plugins) wiki page.

## Format Not Listed?

If your format isn't listed, you have two options:

1. **Check the Plugin Gallery** — a community plugin may already exist
2. **Build your own plugin** — QuickLook's plugin SDK makes it straightforward

<LearnMore :links="[{ text: 'Browse Plugins', href: '/features/plugins', icon: 'puzzle' }]" />

::: tip HEIC Support
HEIC/HEIF images require the **HEIF Image Extensions** codec from the Microsoft Store. QuickLook handles the rendering once the codec is installed.
:::

## Learn More

<LearnMore :links="[
  { text: 'Plugins', href: '/features/plugins', icon: 'puzzle' },
  { text: 'Keyboard Shortcuts', href: '/guide/quick-start#keyboard-controls', icon: 'keyboard' },
  { text: 'Troubleshooting', href: '/resources/troubleshooting', icon: 'help' },
]" />
