// document.addEventListener("DOMContentLoaded", () => {
//     chrome.storage.local.get(null, data => {
//       const statsList = document.getElementById("stats");
//       statsList.innerHTML = "";
  
//       const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
  
//       sorted.forEach(([site, time]) => {
//         const li = document.createElement("li");
//         li.textContent = `${site}: ${(time / 60).toFixed(1)} min`;
//         statsList.appendChild(li);
//       });
//     });
//   });
  

document.addEventListener("DOMContentLoaded", () => {
    loadStats();
  
    // Refresh stats manually
    const refreshBtn = document.getElementById("refresh-btn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", loadStats);
    }
  
    // Reset stats
    const resetBtn = document.getElementById("reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        chrome.storage.local.clear(() => {
          loadStats();
        });
      });
    }
  });
  
  function loadStats() {
    chrome.storage.local.get(null, data => {
      const statsList = document.getElementById("stats");
      const totalTimeEl = document.getElementById("total-time");
  
      if (statsList) statsList.innerHTML = "";
  
      // Sort sites by most time spent
      const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
  
      // Calculate total time
      const total = sorted.reduce((sum, [, time]) => sum + time, 0);
      if (totalTimeEl) {
        totalTimeEl.textContent = `${(total / 60).toFixed(1)} min`;
      }
  
      // Show top 5 sites
      sorted.slice(0, 5).forEach(([site, time]) => {
        const li = document.createElement("li");
        li.textContent = `${site}: ${(time / 60).toFixed(1)} min`;
        statsList.appendChild(li);
      });
  
      // Draw chart
      drawChart(sorted.slice(0, 5));
    });
  }
  
  function drawChart(stats) {
    const canvas = document.getElementById("timeChart");
    if (!canvas) return;
  
    const ctx = canvas.getContext("2d");
    const labels = stats.map(([site]) => site);
    const values = stats.map(([, time]) => (time / 60).toFixed(1));
  
    if (window.chartInstance) {
      window.chartInstance.destroy();
    }
  
    window.chartInstance = new Chart(ctx, {
      type: "pie",
      data: {
        labels: labels,
        datasets: [{
          data: values,
          backgroundColor: [
            "#ff9999", "#66b3ff", "#99ff99",
            "#ffcc99", "#c2c2f0"
          ]
        }]
      },
      options: {
        plugins: {
          legend: {
            position: "bottom"
          }
        }
      }
    });
  }
  