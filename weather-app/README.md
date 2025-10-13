COMPANY: CODTECH IT SOLUTIONS

NAME: TANNU

INTERN ID: CT04DY2558

DOMAIN: FULL STACK WEB DEVELOPMENT

DURATION: 4 WEEKS

MENTOR: NEELA SANTOSH


<img width="1280" height="800" alt="Image" src="https://github.com/user-attachments/assets/35aa9100-75bd-4af3-ad0e-f1ca48f6fe4c" />
<img width="1280" height="800" alt="Image" src="https://github.com/user-attachments/assets/84cf3eab-586f-4299-95d8-a9c31815a798" />


<img width="1280" height="800" alt="Image" src="https://github.com/user-attachments/assets/776e2006-b017-4191-a68d-6b50190fe906" />

<img width="1280" height="800" alt="Image" src="https://github.com/user-attachments/assets/94b7cf57-3748-4d35-9923-a3f8fd023d89" />

🌦️ React Weather App

A modern, responsive Weather Application built with React and the Open-Meteo API.
It provides real-time weather updates, hourly temperature charts, theme switching (light/dark), multi-language support, and unit conversion (Celsius/Fahrenheit) — all in a clean, minimal UI.

🚀 Features

✅ Live Weather Data – Fetches current weather, hourly forecast, sunrise/sunset info.
✅ Search by City – Type any city to get instant weather updates.
✅ Interactive Charts – Visualize hourly temperatures using Chart.js.
✅ Dark/Light Theme – Toggle themes with one click.
✅ Multi-Language Support – Choose between English, Hindi, and French.
✅ Metric/Imperial Units – Switch between °C/km/h and °F/mph.
✅ Responsive Design – Works seamlessly on desktop and mobile.
✅ LocalStorage Theme Memory – Remembers your theme preferences.

🧩 Tech Stack
Category	Technologies Used
Frontend Framework	React.js
Charts & Visualization	Chart.js + react-chartjs-2
Styling	CSS3
API Provider	Open-Meteo Weather API

Language & Units	Multi-language + Metric/Imperial toggle
🛠️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/yourusername/react-weather-app.git
cd react-weather-app

2️⃣ Install dependencies
npm install

3️⃣ Start the development server
npm start

4️⃣ Open in your browser

Navigate to 👉 http://localhost:3000

🌍 API Reference

This app uses the Open-Meteo API for weather data.

Weather API:
https://api.open-meteo.com/v1/forecast

Geocoding API (for city search):
https://geocoding-api.open-meteo.com/v1/search

Example API Call:

https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.0&current_weather=true&hourly=temperature_2m,windspeed_10m&daily=sunrise,sunset&timezone=auto

📂 Folder Structure
react-weather-app/
├── src/
│   ├── App.js            # Main app component
│   ├── styles.css        # Styling for the app
│   ├── index.js          # React entry point
│   └── components/       # (Optional) Modular components
├── public/
│   ├── index.html
│   └── favicon.ico
├── package.json
└── README.md

⚙️ Core Components
Component	Description
HomePage	Search and display current weather info
ChartsPage	Shows hourly temperature chart
SettingsPage	Toggle theme, language, and unit system
AboutPage	App info and credits
App.js	Handles routing, state, and layout
🌈 How It Works

App loads default coordinates (New York by default).

Fetches weather data from Open-Meteo API.

Displays current weather info and forecast chart.

You can:

🔍 Search new cities

🌗 Switch themes

🌐 Change languages

🔄 Toggle between °C ↔ °F

🧪 Example Usage

Type "Delhi" in the search bar → Hit Search → See weather details.

Go to Charts → View hourly temperature trends.

In Settings, switch to Dark Mode or change Language to Hindi.

Check About for app info.

🎨 UI Preview

Pages:

🏠 Home – Search & Current Weather

📈 Charts – Hourly Forecast

⚙️ Settings – Customize Preferences

ℹ️ About – App Info

🧑‍💻 Developer Notes

Save your API responses locally for faster reloads (optional).

Can be extended with geolocation-based auto-detection.

Supports further localization and new units (like m/s, K).

📜 License

This project is open-source under the MIT License
.

👩‍💻 Author

Developed by: Tannu Ghangas
📧 Feel free to connect for collaboration or suggestions!
