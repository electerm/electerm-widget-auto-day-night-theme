/* global electerm */
const day = {
  background: '#f8fafc',
  foreground: '#202c3c',
  cursor: '#075baf',
  cursorAccent: '#f8fafc',
  selectionBackground: '#ccdef4',
  black: '#202938',
  red: '#ab2433',
  green: '#176436',
  yellow: '#8f5400',
  blue: '#194eab',
  magenta: '#833f96',
  cyan: '#00636b',
  white: '#566275',
  brightBlack: '#485b70',
  brightRed: '#d1263c',
  brightGreen: '#007842',
  brightYellow: '#9a6200',
  brightBlue: '#005cd6',
  brightMagenta: '#a42899',
  brightCyan: '#00747b',
  brightWhite: '#647288'
}

const night = {
  background: '#111822',
  foreground: '#dce5ee',
  cursor: '#88dbff',
  cursorAccent: '#111822',
  selectionBackground: '#334b67',
  black: '#73859c',
  red: '#ff8288',
  green: '#87d9a2',
  yellow: '#f0c674',
  blue: '#80baff',
  magenta: '#d7a1f3',
  cyan: '#65d4d8',
  white: '#d2dbe8',
  brightBlack: '#91a1ba',
  brightRed: '#ffa69f',
  brightGreen: '#b0edbc',
  brightYellow: '#ffe19c',
  brightBlue: '#a2d2ff',
  brightMagenta: '#e5beff',
  brightCyan: '#98eaea',
  brightWhite: '#f4f8ff'
}

let settings
let applied

function hour (value, fallback) {
  return Number.isInteger(value) && value >= 0 && value < 24 ? value : fallback
}

function phase (now) {
  const from = hour(settings.dayStart, 7)
  const to = hour(settings.nightStart, 19)
  const current = now.getHours()
  const daytime = from <= to
    ? current >= from && current < to
    : current >= from || current < to
  return daytime ? day : night
}

function applyTheme (detail) {
  settings = detail.settings
  applied = phase(new Date())
  return { themeConfig: applied }
}

// Electerm runs hooks on subscription and on theme changes. Register the
// replacement first so the host never has to show the unmodified theme.
let unsubscribe = electerm.onThemeApply(applyTheme)

function checkClock () {
  const now = new Date()
  if (settings && phase(now) !== applied) {
    const previous = unsubscribe
    unsubscribe = electerm.onThemeApply(applyTheme)
    previous()
  }
  setTimeout(checkClock, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()))
}

// The widget worker and its timer are destroyed together when stopped.
checkClock()
