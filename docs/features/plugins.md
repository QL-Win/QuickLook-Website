---
title: Plugins
description: Official QuickLook plugins for Office documents, PDF, PostScript and CAD files.
---

# Plugins

<span class="ql-badge">Features</span>

QuickLook's plugin system lets the community extend preview support to any file type. Plugins install straight from QuickLook.

## Plugin Gallery

<PluginCard />

## Installing a Plugin

1. Download the `.qlplugin` file from the plugin's GitHub Releases page
2. Make sure QuickLook is running
3. Select the `.qlplugin` file in Windows Explorer and press **Space**
4. Click **Install** in the preview
5. Right-click the tray icon → **Quit**, then relaunch QuickLook

The new format is supported after the restart.

## Managing Plugins

::: warning Still in Development
Plugin management via a Settings panel is not yet available. To remove a plugin, quit QuickLook and delete the plugin's folder from QuickLook's data folder (see the wiki below).
:::

**Resources:**

<LearnMore :links="[{ text: 'Available Plugins', href: 'https://github.com/QL-Win/QuickLook/wiki/Available-Plugins', icon: 'book' }]" />

## Learn More

<LearnMore :links="[
  { text: 'Supported File Formats', href: '/features/file-support', icon: 'file' },
  { text: 'Installation', href: '/guide/installation', icon: 'download' },
  { text: 'Troubleshooting', href: '/resources/troubleshooting', icon: 'help' },
]" />
