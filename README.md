# Auto Day/Night Theme

English | [简体中文](README_CN.md)

Switch all terminal panes to a light palette at **07:00** and a dark palette at **19:00**. Both hours are configurable. The widget checks the device’s local clock every minute, so open terminals switch while you work. Electerm’s interface and saved themes stay unchanged.

## Install

Use an Electerm build that supports `electerm.onThemeApply`. Open **Settings → Widgets → Import** and paste this repository name.

```text
electerm/electerm-widget-auto-day-night-theme
```

You can also select a local clone with **Import folder**. The widget starts on first import with **Start with Electerm** enabled.

## Set the schedule

| Setting | Default | Background | Text |
| --- | --- | --- | --- |
| Day starts at | 7 | `#f8fafc` | `#202c3c` |
| Night starts at | 19 | `#111822` | `#dce5ee` |

Enter whole hours from 0 to 23. For a night shift, set **Day starts at** to 22 and **Night starts at** to 6. This keeps the light palette from 22:00 through 05:59. Equal hours keep the dark palette all day. Invalid hours fall back to the corresponding defaults.

For a gradual shift between warm and cool dark colors, see [Dynamic Time Theme](https://github.com/electerm/electerm-widget-dynamic-time-theme).

## Change settings or stop

1. Under **Settings → Widgets → Running instances**, stop **Auto Day/Night Theme**.
2. Select **Auto Day/Night Theme** in the widget list and adjust the settings.
3. Click **Start**. Electerm remembers your choices.

Stopping the widget restores the underlying colors immediately. To keep it off after restarting Electerm, disable auto-run under **Running instances** before stopping it. If multiple widgets set the same colors, the last one started takes precedence. Use one full terminal theme at a time.

## Development

[theme.js](theme.js) runs in Electerm’s widget worker and returns only terminal colors. Run `npm test` with Node.js 24 to check the manifest, translations and theme behavior. No dependencies are required.
