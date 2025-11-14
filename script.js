const apiKey = "c8977a44b7b7400e80740921251111"; // your API key
const baseUrl = "http://api.weatherapi.com/v1/current.json";

document.getElementById("getWeatherBtn").addEventListener("click", async () => {
  const location = document.getElementById("locationInput").value.trim();
  const errorMsg = document.getElementById("errorMsg");
  const weatherResult = document.getElementById("weatherResult");

  errorMsg.textContent = "";
  weatherResult.classList.add("hidden");

  if (!location) {
    errorMsg.textContent = "Please enter a city name!";
    return;
  }

  try {
    const response = await fetch(`${baseUrl}?key=${apiKey}&q=${location}&aqi=yes`);
    const data = await response.json();

    if (data.error) {
      errorMsg.textContent = "City not found. Try again!";
      return;
    }

    document.getElementById("cityName").textContent = `${data.location.name}, ${data.location.country}`;
    document.getElementById("temperature").textContent = `Temperature: ${data.current.temp_c}°C`;
    document.getElementById("condition").textContent = data.current.condition.text;
    document.getElementById("weatherIcon").src = `https:${data.current.condition.icon}`;
    weatherResult.classList.remove("hidden");
  } catch (error) {
    errorMsg.textContent = "Error fetching weather data.";
    console.error(error);
  }
});
