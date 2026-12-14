# Step Count

A static step-activity dashboard built with HTML, CSS, and D3.js. It visualizes a fictional 24-hour day and a fictional 28-day month using bundled sample data.

## Features

- Hourly step bar chart for today
- 28-day step bubble chart
- Worst, average, and best day summaries
- Monthly and today's total step counts
- D3 transitions and hover interactions
- Responsive dashboard layout for mobile, tablet, and desktop screens

## Dummy Data

All values shown by this project are imaginary and stored directly in `js/data.js`:

- `todayData` contains 24 hourly step counts
- `monthData` contains 28 daily step counts

No sensor, browser API, backend, or database is used.

## Project Structure

```text
step-count/
├── index.html       # Page markup and script/style loading
├── style.css        # Dashboard layout, colors, and chart styles
├── js/
│   ├── data.js      # Imaginary today and 28-day datasets
│   ├── today.js     # Hourly bar-chart rendering
│   ├── month.js     # 28-day bubble-chart rendering
│   └── stats.js     # Summary statistic calculations
└── README.md
```

## Getting Started

This project has no build step or package dependencies.

### Option 1: Open directly

Open `index.html` in a modern web browser.

### Option 2: Run a local server

From the project root:

```bash
python3 -m http.server 4173
```

Then visit [http://localhost:4173](http://localhost:4173).

## Dependencies

The project loads the following resources from CDNs:

- [D3.js v7](https://d3js.org/d3.v7.min.js)
- [Inter font](https://rsms.me/inter/inter.css)

An internet connection is required for these resources.
