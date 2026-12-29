import { Box, FileSpreadsheet, FileText, PenTool } from "@lucide/vue"

// The plugin cards on the Features > Plugins page.
// Icons come from Lucide (https://lucide.dev/icons). Each one is a Vue component.
export const plugins = [
  {
    name: "OfficeViewer",
    author: "QL-Win",
    desc: "Word, Excel and PowerPoint previews without Office installed.",
    exts: [".docx", ".xlsx", ".pptx"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".05s",
    icon: FileSpreadsheet,
  },
  {
    name: "PdfViewer-Native",
    author: "QL-Win",
    desc: "Native PDF viewing built on WebView2.",
    exts: [".pdf"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".1s",
    icon: FileText,
  },
  {
    name: "PostScriptViewer",
    author: "QL-Win",
    desc: "Preview PostScript and Encapsulated PostScript files.",
    exts: [".ps", ".eps"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".15s",
    icon: PenTool,
  },
  {
    name: "CADImport",
    author: "QL-Win",
    desc: "Preview CAD drawings and plotter files.",
    exts: [".dwg", ".dxf", ".plt", ".cgm"],
    url: "https://github.com/QL-Win/QuickLook/wiki/Available-Plugins",
    delay: ".2s",
    icon: Box,
  },
]
