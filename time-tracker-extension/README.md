COMPANY: CODTECH IT SOLUTIONS

NAME: TANNU

INTERN ID: CT04DY2558

DOMAIN: FULL STACK WEB DEVELOPMENT

DURATION: 4 WEEKS

MENTOR: NEELA SANTOSH


<img width="393" height="601" alt="Image" src="https://github.com/user-attachments/assets/1fbe1933-a640-4650-b028-27c7ffe2a773" />


# ⏱ Time Tracker & Productivity Analytics (Chrome Extension)

A simple Chrome extension that tracks how much time you spend on different websites and shows productivity analytics with charts.  
Built with **Manifest V3**, **JavaScript**, and **Chart.js**.

---

## 🚀 Features
- Tracks time spent on each website (in minutes).  
- Shows **total daily time** across all sites.  
- Displays a **Top 5 websites list**.  
- Visualizes data using a **Pie Chart** (powered by Chart.js).  
- Manual **Refresh** button to update stats.  
- **Reset** button to clear all data.  

---

## 📂 Project Structure
time-tracker-extension/
│── manifest.json # Extension manifest (MV3)
│── background.js # Tracks time in the background
│── popup.html # Popup UI
│── popup.js # Logic for displaying stats
│── styles.css # Popup styles
│── README.md # Documentation


---

## ⚙️ Installation (Load Unpacked)
1. Clone or download this repository.  
2. Open Chrome and go to:  

chrome://extensions/
3. Enable **Developer Mode** (top right).  
4. Click **Load unpacked** and select the project folder (`time-tracker-extension`).  
5. Pin the extension from the extensions menu (puzzle icon → 📌).  

---

## 🖥 Usage
1. Browse websites as usual.  
2. Click the extension icon (⏱) to open the popup.  
3. See:
- **Total time today**
- **Top 5 websites**
- **Pie chart breakdown**
4. Use **Refresh** to update stats.  
5. Use **Reset** to clear all tracking data.  

---

## 📊 Example Screenshot
*(You can add a screenshot here after testing — `popup.html` with chart and stats.)*

---

## 🛠 Tech Stack
- **Manifest V3 (Chrome Extensions API)**  
- **JavaScript (ES6)**  
- **Chart.js (for charts)**  
- **HTML/CSS (UI)**  

---

## 🔮 Future Improvements
- ✅ Auto-reset stats every day at midnight.  
- ✅ Categorize sites into *Productive* vs *Unproductive*.  
- ✅ Export stats (CSV/JSON).  
- ✅ Sync across devices using `chrome.storage.sync`.  

---

## 📜 License
This project is for **educational & personal productivity use**.  
Feel free to modify and improve, but please give credit if you share your own version.  
