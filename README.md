🌍 Earthquake Visualizer

An interactive web app that visualizes recent earthquake activity worldwide using the **USGS Earthquake API**.  
Built with **React + Vite + Tailwind CSS + React-Leaflet**.

---

## 🚀 Features

- Interactive world map with **earthquake markers**  
- Markers sized & colored by **magnitude**  
- Popups with:
  - Magnitude
  - Location
  - Depth
  - Local time
  - Link to USGS details
- **Filter** earthquakes by minimum magnitude (slider)  
- **Fit to data** (auto-zoom map to visible markers)  
- **Auto-refresh every 5 minutes** + manual refresh button  
- Responsive design for desktop and mobile  
- Error handling (network/API issues)  

---

## 🛠 Tech Stack

- **React 18 + Vite** (frontend framework + build tool)  
- **Tailwind CSS** (UI styling)  
- **Leaflet + React-Leaflet** (map rendering & interactivity)  
- **USGS Earthquake GeoJSON API**  
  👉 `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`

---

## 📂 Project Structure

earthquake-visualizer/
│── index.html
│── package.json
│── vite.config.js
│── postcss.config.js
│── tailwind.config.js
│
└── src/
│── main.jsx
│── App.jsx
│── index.css
│
├── components/
│ ├── MapView.jsx
│ └── Controls.jsx
│
└── utils/
└── magnitudeColor.js

yaml
Copy code

---

## ⚡ Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/codecrafter10/EV.git
cd earthquake-visualizer
2. Install dependencies
bash
Copy code
npm install
3. Run locally
bash
Copy code
npm run dev
App runs at: http://localhost:5173

4. Build for production
bash
Copy code
npm run build
npm run preview
🌍 Deployment
You can deploy this app easily on:

Vercel

Netlify

CodeSandbox / StackBlitz