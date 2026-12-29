// The text of the install guide tabs. The "d" fields may contain small HTML tags (<kbd>, <code>, <strong>).
export const tabs = [
  { id: 'store', label: 'Microsoft Store' },
  { id: 'github', label: 'GitHub' },
  { id: 'cli', label: 'WinGet / Scoop' },
]

export const storeSteps = [
  { t: 'Open the Microsoft Store', d: 'Press <kbd>Win</kbd> and search for "Microsoft Store".' },
  { t: 'Search for QuickLook', d: 'Look for the app by <strong>Paddy Xu</strong>.' },
  { t: 'Click Install', d: 'QuickLook starts automatically with Windows.' },
  { t: 'Note on updates', d: '⚠️ Microsoft Store updates may lag behind GitHub releases. For the latest version immediately, use the <strong>GitHub</strong> tab.' },
]

export const ghSteps = [
  { t: 'Click Download', d: 'Hit the button below — it fetches the latest <code>.exe</code> installer directly from GitHub Releases.' },
  { t: 'Run the installer', d: 'Double-click the downloaded <code>.exe</code> and follow the wizard.' },
  { t: 'Done', d: 'QuickLook is installed. Look for its icon in the system tray near the clock.' },
]

// Package managers: name and the command to copy
export const pms = [
  { n: '📦 WinGet', code: 'winget install QL-Win.QuickLook' },
  { n: '🥄 Scoop', code: 'scoop bucket add extras\nscoop install quicklook' },
]
