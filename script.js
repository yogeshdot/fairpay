const WEATHER_API_KEY = "YOUR_OPENWEATHER_API_KEY";

// Weather detection
async function getWeather() {
  const city = "Chennai";
  const url =
   ' https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric';
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.weather[0].main.toLowerCase().includes("rain");
  } catch {
    return false; // fallback
  }
}

// Traffic detection AI
function getTrafficAI() {
  let hour = new Date().getHours();
  if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 19)) return "high";
  else if (hour >= 11 && hour <= 16) return "medium";
  else return "low";
}

// Calculate Fare with AI-thinking effect
async function calculateFare() {
  let weight = Number(document.getElementById("weight").value);
  if (!weight) return alert("Enter weight");

  let resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "🤖 AI analyzing...";
  resultDiv.classList.remove("show");

  // AI thinking delay
  setTimeout(async () => {
    let rain = await getWeather();
    let traffic = getTrafficAI();

    let fare = 50 + weight * 2;
    if (rain) fare += 20;
    if (traffic === "medium") fare += 15;
    if (traffic === "high") fare += 30;

    let badge =
      fare < 80 ? "🟢 Low Fare" :
      fare < 120 ? "🟡 Medium Fare" :
      "🔴 High Fare";

    resultDiv.innerHTML =
      `🌦 Weather: ${rain ? "Rain" : "Clear"}<br>
       🚦 Traffic: ${traffic.toUpperCase()}<br>
       💰 Fare: ₹${fare}<br>${badge}`;
    resultDiv.classList.add("show");

    // Store for calculation page
    localStorage.setItem("weight", weight);
    localStorage.setItem("rain", rain);
    localStorage.setItem("traffic", traffic);
    localStorage.setItem("fare", fare);

    drawChart(weight, rain, traffic, fare);
  }, 1500);
}

// Chart.js
function drawChart(weight, rain, traffic, fare) {
  new Chart(document.getElementById("fareChart"), {
    type: "bar",
    data: {
      labels: ["Base", "Weight", "Rain", "Traffic", "Total"],
      datasets: [{
        data: [
          50,
          weight*2,
          rain?20:0,
          traffic=="high"?30:traffic=="medium"?15:0,
          fare
        ],
        backgroundColor: ["#3498db","#2ecc71","#95a5a6","#f39c12","#e74c3c"]
      }]
    },
    options: { plugins: { legend: { display: false } } }
  });
}