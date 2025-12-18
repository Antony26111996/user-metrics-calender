# User Metrics Calendar

A React-based calendar application that displays user activity metrics with bar graph visualization. Click on any date to view detailed user data in an interactive chart.

## Quick Start

```bash
# Install dependencies
npm install

# Run the application
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## What It Does

- Displays an interactive calendar with **Month**, **Week**, and **Day** views
- Highlights dates that have user metrics data
- Shows a **bar graph popup** when clicking on a date with data
- Displays a **warning message** when clicking on a date without data

## Tech Stack

- **React 19** - UI Framework
- **Redux Toolkit** - State Management
- **React Big Calendar** - Calendar Component
- **Chart.js** - Bar Graph Visualization
- **Moment.js** - Date Handling

## Project Structure

```
src/
├── components/
│   ├── Calendar.jsx      # Calendar with date selection
│   ├── Calendar.css
│   ├── DataPopup.jsx     # Popup with bar graph / warning
│   └── DataPopup.css
├── data/
│   └── metricsData.json  # Sample user metrics data
├── redux/
│   ├── store.js          # Redux store
│   └── calendarSlice.js  # Calendar state management
├── App.jsx
└── index.jsx
```

## Data Format

Data is stored in `DD-MM-YYYY` format:

```json
{
  "18-12-2025": [
    {"user_1": 5},
    {"user_2": 8},
    {"user_3": 3},
    {"user_4": 12}
  ]
}
```

## Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
