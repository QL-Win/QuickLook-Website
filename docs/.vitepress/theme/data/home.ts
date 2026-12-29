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

// "Keyboard first" feature tile: [key, what it does]
export const shortcutKeys = [
  ['Space', 'Toggle preview'],
  ['Esc', 'Close preview'],
  ['F11', 'Full screen'],
  ['Enter', 'Open with default app'],
]

// "As simple as pressing Space" section
export const howItWorksSteps = [
  { title: 'Select a file', desc: 'Click any file in Windows Explorer — image, video, PDF, code, zip, or anything else.' },
  { title: 'Press Space', desc: 'Hit the Spacebar. QuickLook intercepts it and instantly springs open a live preview.' },
  { title: 'Preview & move on', desc: 'Full-resolution preview appears. Press Space or Esc to close. Zero friction.' },
]

// "Preview anything" section: the format chips
export const formatChips = ['Images', 'Video', 'Audio', 'PDF', 'Code', 'Archives', 'Markdown', 'Fonts', '3D Models', 'Office', 'ePub', 'Plugins+']
