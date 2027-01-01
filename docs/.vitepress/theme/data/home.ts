// The lists behind the home page sections. Edit the wording here; the components only draw them.

// Bars of the audio waveform in the demo scene (a smooth, natural-looking wave)
export const waveBars = Array.from({ length: 48 }, (_, i) =>
  Math.round(14 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)) * 50),
)

// The fake PDF in the demo scene: widths of the text lines and heights of the chart bars (in %)
export const pdfLineWidths = [96, 90, 94, 62, 92, 80]
export const pdfChartBars = [34, 52, 45, 70, 62, 96]

// "Preview anything" feature tile: the file-type labels
export const fileExtensions = 'jpg mp4 pdf ts zip png mp3 docx md ttf heic mkv csv py 7z'.split(' ')

// "Plugin ecosystem" feature tile: [name, file types it adds]
export const featurePlugins = [
  ['OfficeViewer', '.docx .xlsx'],
  ['PdfViewer', '.pdf'],
  ['CADImport', '.dwg .dxf'],
]

// The six feature cards, in order. Their title and text are in the locales/*/messages.json files
// (features.<key>.title and features.<key>.details); the little picture on each card is chosen by its position.
export const featureKeys = ['instant', 'formats', 'plugins', 'theme', 'keyboard', 'open']

// "Keyboard first" feature tile: [key on the keyboard, key of its label in the locales files]
export const shortcutKeys = [
  ['Space', 'keys.toggle'],
  ['Esc', 'keys.close'],
  ['F11', 'keys.fullscreen'],
  ['Enter', 'keys.open'],
]

// "As simple as pressing Space" section: the text is steps.<key>.title / steps.<key>.desc in the locales files
export const howItWorksSteps = ['select', 'press', 'preview']

// "Preview anything" section: the chips, as formats.<key> in the locales files
export const formatChips = ['images', 'video', 'audio', 'pdf', 'code', 'archives', 'markdown', 'fonts', 'models', 'office', 'epub', 'plugins']
