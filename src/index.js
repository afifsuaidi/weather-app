import "./style.css";

import { getWeather } from "./api.js";
import { processWeatherData } from "./weather.js";

let unit = "celsius";
let currentWeather = null;

const form = document.querySelector("form");
const locationInput = document.querySelector("#location");

const locationName = document.querySelector("#location-name");
const temperature = document.querySelector("#temperature");
const weatherIcon = document.querySelector("#weather-icon");
const condition = document.querySelector("#condition");

const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const uvIndex = document.querySelector("#uv-index");

const forecastContainer = document.querySelector("#forecast-container");

const errorMessage = document.querySelector("#error-message");

const unitToggle = document.querySelector("#unit-toggle");

function displayWeather(weather) {
    locationName.textContent = weather.location;
    weatherIcon.innerHTML = `
        <iconify-icon
            icon="${getWeatherIcon(weather.icon)}"
        ></iconify-icon>
    `;
    condition.textContent = weather.condition;

    if (unit === "celsius") {
        temperature.textContent = `${weather.temperature.toFixed(1)} °C`;
        feelsLike.textContent = `Feels like: ${weather.feelsLike.toFixed(1)} °C`;
    } else {
        const fahrenheit = (weather.temperature * 9) / 5 + 32;
        const feelsLikeFahrenheit = (weather.feelsLike * 9) / 5 + 32;

        temperature.textContent = `${fahrenheit.toFixed(1)} °F`;
        feelsLike.textContent = `Feels like: ${feelsLikeFahrenheit.toFixed(1)} °F`;
    }

    humidity.textContent = `Humidity: ${weather.humidity}%`;
    windSpeed.textContent = `Wind: ${weather.windSpeed} km/h`;
    uvIndex.textContent = `UV Index: ${weather.uvIndex}`;
}

function getWeatherIcon(icon) {
    const icons = {
        "clear-day": "wi:day-sunny",
        "clear-night": "wi:night-clear",
        "partly-cloudy-day": "wi:day-cloudy",
        "partly-cloudy-night": "wi:night-alt-cloudy",
        "cloudy": "wi:cloudy",
        "rain": "wi:rain",
        "showers-day": "wi:day-showers",
        "showers-night": "wi:night-alt-showers",
        "thunder-rain": "wi:thunderstorm",
        "thunder-showers-day": "wi:day-thunderstorm",
        "thunder-showers-night": "wi:night-alt-thunderstorm",
        "snow": "wi:snow",
        "snow-showers-day": "wi:day-snow",
        "snow-showers-night": "wi:night-alt-snow",
        "fog": "wi:fog",
        "wind": "wi:strong-wind",
    };

    return icons[icon] || "wi:na";
}

function displayForecast(forecast) {
    forecastContainer.innerHTML = "";

    forecast.forEach((day) => {
        const card = document.createElement("div");
        card.classList.add("forecast-card");

        const date = document.createElement("p");
        date.classList.add("forecast-date");

        const formattedDate = new Date(`${day.date}T00:00:00`)
            .toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
            });

        date.textContent = formattedDate;

        const icon = document.createElement("iconify-icon");
        icon.classList.add("forecast-icon");
        icon.setAttribute("icon", getWeatherIcon(day.icon));

        const condition = document.createElement("p");
        condition.classList.add("forecast-condition");
        condition.textContent = day.condition;

        const temperature = document.createElement("p");
        temperature.classList.add("forecast-temperature");

        if (unit === "celsius") {
            temperature.textContent =
                `${day.maxTemperature.toFixed(1)} °C / ${day.minTemperature.toFixed(1)} °C`;
        } else {
            const maxFahrenheit = (day.maxTemperature * 9) / 5 + 32;
            const minFahrenheit = (day.minTemperature * 9) / 5 + 32;

            temperature.textContent =
                `${maxFahrenheit.toFixed(1)} °F / ${minFahrenheit.toFixed(1)} °F`;
        }

        card.append(date, icon, condition, temperature);

        forecastContainer.appendChild(card);
    });
}


form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const location = locationInput.value;

    errorMessage.textContent = "";

    try {
        const weatherData = await getWeather(location);

        const weather = processWeatherData(weatherData);

        currentWeather = weather;

        displayWeather(currentWeather);

        displayForecast(currentWeather.forecast);

    } catch (error) {
        errorMessage.textContent = "Location not found. Please try again.";
    }
});

unitToggle.addEventListener("click", () => {
    if (currentWeather === null) {
        return;
    }

    if (unit === "celsius") {
        unit = "fahrenheit";
        unitToggle.textContent = "°C";
    } else {
        unit = "celsius";
        unitToggle.textContent = "°F";
    }

    displayWeather(currentWeather);
    displayForecast(currentWeather.forecast);
});