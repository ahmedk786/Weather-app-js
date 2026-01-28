const apiKey = "2b75220f6adfc6c6d2cab08745bda051";

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Enter a city name");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        alert("City not found");
        return;
      }

      document.getElementById("weatherCard").style.display = "block";

      document.getElementById("cityName").innerText =
        `${data.name}, ${data.sys.country}`;

      document.getElementById("temp").innerText =
        `${Math.round(data.main.temp)}°C`;

      document.getElementById("condition").innerText =
        data.weather[0].description.toUpperCase();

      document.getElementById("humidity").innerText =
        `💧 Humidity ${data.main.humidity}%`;

      document.getElementById("wind").innerText =
        `🌬 Wind ${data.wind.speed} m/s`;

      document.getElementById("feels").innerText =
        `🔥 Feels ${Math.round(data.main.feels_like)}°C`;

      document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    })
    .catch(() => alert("Network error"));
}
