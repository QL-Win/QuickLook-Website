import { Code, FolderOpen, Keyboard, Monitor, Puzzle, Zap } from "@lucide/vue"

// The feature cards on the Features > Overview page.
// Icons come from Lucide (https://lucide.dev/icons). Each one is a Vue component.
export const features = [
  {
    title: "Instant Preview",
    desc: "Opens in milliseconds. No launch overhead, no spinners. Just Space and see.",
    icon: Zap,
  },
  {
    title: "300+ File Formats",
    desc: "Images, video, audio, PDF, code, archives and more — all handled natively.",
    icon: FolderOpen,
  },
  {
    title: "Syntax Highlighting",
    desc: "Source code previewed with full syntax highlighting for 100+ languages.",
    icon: Code,
  },
  {
    title: "Plugin Ecosystem",
    desc: "Extend with community plugins for Office docs, PDF, CAD and more.",
    icon: Puzzle,
  },
  {
    title: "HiDPI & 4K Ready",
    desc: "Sharp rendering across 4K, HiDPI and multi-monitor setups with per-display DPI.",
    icon: Monitor,
  },
  {
    title: "Keyboard First",
    desc: "Fully operable from the keyboard, from opening a preview to closing it.",
    icon: Keyboard,
  },
  ];
