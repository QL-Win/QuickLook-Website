import { AppWindow, Archive, Camera, Code, FileSpreadsheet, FileText, Globe, Image, Mail, Music, Package, Palette, Type, Video } from "@lucide/vue"

// Every file type group shown on the Features > File support page.
// `more` = how many further types of that group are in the official SUPPORTED_FORMATS.md
// (video and audio have no count: that file only lists examples, "most common formats").
// Icons come from Lucide (https://lucide.dev/icons). Each one is a Vue component.
export const cats = [
  {
    name: "Images",
    exts: ["jpg", "png", "gif", "webp", "heic", "svg", "avif", "tiff"],
    more: 54,
    icon: Image,
  },
  {
    name: "RAW Camera",
    exts: ["arw", "cr2", "nef", "dng", "raf", "orf", "rw2"],
    more: 28,
    icon: Camera,
  },
  {
    name: "Video",
    exts: ["mp4", "mkv", "avi", "mov", "webm", "wmv"],
    icon: Video,
  },
  {
    name: "Audio",
    exts: ["mp3", "flac", "wav", "aac", "ogg", "m4a"],
    icon: Music,
  },
  {
    name: "PDF & Docs",
    exts: ["pdf", "txt", "rtf", "csv", "log"],
    more: 24,
    icon: FileText,
  },
  {
    name: "Office",
    exts: ["docx", "xlsx", "pptx", "odt", "ods"],
    more: 9,
    icon: FileSpreadsheet,
  },
  {
    name: "Code",
    exts: ["js", "ts", "py", "go", "rs", "java", "cpp", "cs"],
    more: 115,
    icon: Code,
  },
  {
    name: "Web",
    exts: ["html", "css", "json", "xml", "yaml", "mhtml"],
    more: 3,
    icon: Globe,
  },
  {
    name: "Archives",
    exts: ["zip", "rar", "7z", "tar", "gz", "jar"],
    more: 19,
    icon: Archive,
  },
  {
    name: "Fonts",
    exts: ["ttf", "otf", "woff", "woff2"],
    more: 1,
    icon: Type,
  },
  {
    name: "Design",
    exts: ["fig", "sketch", "xd", "psd", "kra", "xcf"],
    more: 5,
    icon: Palette,
  },
  {
    name: "Mail",
    exts: ["eml", "msg"],
    icon: Mail,
  },
  {
    name: "App Installers",
    exts: ["msi", "apk", "dmg", "deb", "appx", "ipa"],
    more: 11,
    icon: Package,
  },
  {
    name: "Executables",
    exts: ["exe", "dll", "elf", "so", "bin"],
    more: 29,
    icon: AppWindow,
  },
];
