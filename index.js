const apikey = "6aee7f23723fb6b60c6cea6ec22d012f";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const searchBox = document.querySelector(".search input");
const btn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const error = document.querySelector(".error");
const weather = document.querySelector(".weather");

async function checkWeather(city) {
  const url = `${BASE_URL}?units=metric&q=${city}&appid=${apikey}`;

  const response = await fetch(url);
  const data = await response.json();

  console.log(data);

  if (data.cod === "404") {
    error.style.display = "block";
  } else {
    let city_name = document.querySelector(".city");
    city_name.innerText = data.name;
    let temp = document.querySelector(".temp");
    temp.innerText = Math.round(data.main.temp) + "°C";
    let humidity = document.querySelector(".humidity");
    humidity.innerText = data.main.humidity + " %";
    let wind = document.querySelector(".wind");
    wind.innerText = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "images/mist.png";
    } else {
      weatherIcon.src = "images/snow.png";
    }

    error.style.display = "none";
  }
}

btn.addEventListener("click", () => {
  if (searchBox.value === "") {
    error.style.display = "block";
  } else {
    checkWeather(searchBox.value);
    error.style.display = "none";
  }
});

searchBox.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    checkWeather(searchBox.value);
  }
});

