// Weather data (temperatures are always in Celsius)
const sampleWeather = {
  city: "Chennai",
  current: {
    temp: 32,
    condition: "partly cloudy",
    wind: 14,
    humidity: 68
  },
  daily: [
    { date: "2026-12-07", condition: "sunny", max: 34, min: 26 },
    { date: "2026-12-08", condition: "partly cloudy", max: 33, min: 26 },
    { date: "2026-12-09", condition: "rain", max: 30, min: 25 },
    { date: "2026-12-10", condition: "rain", max: 29, min: 24 },
    { date: "2026-12-11", condition: "cloudy", max: 31, min: 25 },
    { date: "2026-12-12", condition: "sunny", max: 35, min: 27 },
    { date: "2026-12-13", condition: "sunny", max: 35, min: 27 }
  ]
};

// Current unit: "C" or "F"
let unit = "C";

// Converts Celsius to Fahrenheit
function toFahrenheit(c) {
  return c * 9 / 5 + 32;
}

// Returns a rounded temperature number in the current unit
function formatTemp(c) {
  if (unit === "F") {
    return Math.round(toFahrenheit(c));
  }
  return Math.round(c);
}

// Gives an emoji for each condition
function getWeatherEmoji(condition) {
  if (condition === "sunny") return "☀️";
  if (condition === "partly cloudy") return "⛅";
  if (condition === "cloudy") return "☁️";
  if (condition === "rain") return "🌧";
  return "🌡";
}

// Fills the big current-weather card from data
function renderCurrent(data) {
  document.querySelector(".current-city").textContent = data.city;
  document.querySelector(".current-condition").textContent = data.current.condition;
  document.querySelector(".current-temp").textContent = formatTemp(data.current.temp) + "°" + unit;
  document.querySelector(".current-icon").textContent = getWeatherEmoji(data.current.condition);

  const values = document.querySelectorAll(".detail-value");
  values[0].textContent = data.current.wind + " km/h";
  values[1].textContent = data.current.humidity + "%";
}

// Creates the 7 forecast cards from the daily list
function renderForecast(days) {
  const row = document.querySelector(".forecast-row");
  row.innerHTML = "";

  days.forEach(function (day) {
    const dayName = new Date(day.date).toLocaleDateString("en-IN", { weekday: "short" });

    row.innerHTML += `
      <article class="forecast-card">
        <h3 class="forecast-day">${dayName}</h3>
        <span class="forecast-icon" aria-hidden="true">${getWeatherEmoji(day.condition)}</span>
        <p class="forecast-temps">
          <span class="temp-max">${formatTemp(day.max)}°</span>
          <span class="temp-min">${formatTemp(day.min)}°</span>
        </p>
      </article>
    `;
  });
}

// Shows everything on the page
function renderAll() {
  renderCurrent(sampleWeather);
  renderForecast(sampleWeather.daily);
}

// °C / °F toggle button
const unitBtn = document.querySelector("#unit-btn");
unitBtn.addEventListener("click", function () {
  unit = unit === "C" ? "F" : "C";
  unitBtn.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
  renderAll();
});

// Search form
const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchMessage = document.querySelector("#search-message");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();               // stops the page from reloading

  const city = cityInput.value.trim();  // removes extra spaces

  if (city === "") {
    searchMessage.textContent = "Please type a city name.";
    return;
  }

  searchMessage.textContent = "";
  sampleWeather.city = city;            // show the typed name on the card
  renderAll();
  cityInput.value = "";
});

renderAll();
