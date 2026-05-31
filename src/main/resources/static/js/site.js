document.addEventListener("DOMContentLoaded", () => {

    const searchBtn = document.getElementById("searchBtn");
    const quoteBtn = document.getElementById("quoteBtn");

    searchBtn.addEventListener("click", getWeather);
    quoteBtn.addEventListener("click", getQuote);
});

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (city.trim() === "") {
        alert("Please enter a city name");
        return;
    }

    try {

        const response = await fetch(
            `/api/weather?city=${city}`
        );

        const data = await response.json();

        document.getElementById("cityName").textContent =
            data.city;

        document.getElementById("temperature").textContent =
            data.temperature;

        document.getElementById("condition").textContent =
            data.condition;

        document.getElementById("humidity").textContent =
            data.humidity;

        document.getElementById("windSpeed").textContent =
            data.windSpeed;

    } catch (error) {

        console.error(error);
        alert("Failed to fetch weather data.");
    }
}

async function getQuote() {

    try {

        const response =
            await fetch("/api/quote");

        const quote =
            await response.text();

        document.getElementById(
            "quoteText"
        ).textContent = quote;

    } catch (error) {

        console.error(error);

        document.getElementById(
            "quoteText"
        ).textContent =
            "Failed to load quote.";
    }
}