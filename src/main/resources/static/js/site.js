document.addEventListener("DOMContentLoaded", () => {

    const searchBtn =
        document.getElementById("searchBtn");

    const surpriseBtn =
        document.getElementById("surpriseBtn");

    const cityInput =
        document.getElementById("cityInput");

    const locationBtn =
        document.getElementById("locationBtn");

    locationBtn.addEventListener(
        "click",
        getCurrentLocationWeather
    );

    searchBtn.addEventListener(
        "click",
        getWeather
    );

    surpriseBtn.addEventListener(
        "click",
        getRandomContent
    );

    cityInput.addEventListener(
        "input",
        fetchSuggestions
    );

    cityInput.addEventListener(
        "keypress",
        function(event) {

            if(event.key === "Enter") {

                getWeather();

                document.getElementById(
                    "suggestions"
                ).innerHTML = "";
            }
        }
    );

    getRandomContent();
});

async function getWeather() {

    const city =
        document.getElementById(
            "cityInput"
        ).value;

    if(city.trim() === "") {

        alert(
            "Please enter a city name"
        );

        return;
    }

    try {

        const response =
            await fetch(
                `/api/weather?city=${city}`
            );

        const data =
            await response.json();

        document.getElementById(
            "cityName"
        ).textContent =
            data.city;

        document.getElementById(
            "temperature"
        ).textContent =
            data.temperature;

        document.getElementById(
            "condition"
        ).textContent =
            getWeatherEmoji(
                data.condition
            ) +
            " " +
            data.condition;

        document.getElementById(
            "humidity"
        ).textContent =
            data.humidity;

        document.getElementById(
            "windSpeed"
        ).textContent =
            data.windSpeed;

        const weatherIcon =
    document.getElementById("weatherIcon");

weatherIcon.src =
    "https:" + data.icon;

weatherIcon.style.display =
    "block";

        document.getElementById(
            "lastUpdated"
        ).textContent =
            data.lastUpdated;

        applyWeatherCardTheme(
            data.condition
        );

        document.getElementById(
            "suggestions"
        ).innerHTML = "";

        document.querySelector(
            ".weather-card"
        ).scrollIntoView({

            behavior: "smooth",

            block: "center"
        });

    }
    catch(error) {

        console.error(error);

        alert(
            "Failed to fetch weather data."
        );
    }
}

function applyWeatherCardTheme(condition) {

    condition =
        condition.toLowerCase();

    const weatherCard =
        document.querySelector(
            ".weather-card"
        );

    weatherCard.classList.remove(
        "weather-sunny",
        "weather-cloudy",
        "weather-rainy",
        "weather-storm"
    );

    if(
        condition.includes("sun") ||
        condition.includes("clear")
    ) {

        weatherCard.classList.add(
            "weather-sunny"
        );

    } else if (

        condition.includes("rain") ||
        condition.includes("drizzle") ||
        condition.includes("mist")

    ) {

        weatherCard.classList.add(
            "weather-rainy"
        );

    } else if (

        condition.includes("storm") ||
        condition.includes("thunder")

    ) {

        weatherCard.classList.add(
            "weather-storm"
        );

    } else {

        weatherCard.classList.add(
            "weather-cloudy"
        );
    }
}

function getWeatherEmoji(condition) {

    condition =
        condition.toLowerCase();

    if(
        condition.includes("sun") ||
        condition.includes("clear")
    ) {
        return "☀️";
    }

    if(
        condition.includes("rain")
    ) {
        return "🌧️";
    }

    if(
        condition.includes("cloud")
    ) {
        return "☁️";
    }

    if(
        condition.includes("storm")
    ) {
        return "⛈️";
    }

    return "🌤️";
}

async function getQuote() {

    const response =
        await fetch("/api/quote");

    return await response.text();
}

async function getJoke() {

    const response =
        await fetch("/api/joke");

    return await response.text();
}

async function getRandomContent() {

    try {

        const randomChoice =
            Math.random() < 0.5
                ? "quote"
                : "joke";

        let content;

        if(
            randomChoice === "quote"
        ) {

            content =
                await getQuote();

        } else {

            content =
                await getJoke();
        }

        document.getElementById(
            "quoteText"
        ).textContent =
            content;

    }
    catch(error) {

        console.error(error);

        document.getElementById(
            "quoteText"
        ).textContent =
            "Unable to load content.";
    }
}

async function getCurrentLocationWeather() {

    if(
        !navigator.geolocation
    ) {

        alert(
            "Geolocation not supported."
        );

        return;
    }

    navigator.geolocation.getCurrentPosition(

        async(position) => {

            const lat =
                position.coords.latitude;

            const lon =
                position.coords.longitude;

            try {

                const response =
                    await fetch(
                        `/api/weather/location?lat=${lat}&lon=${lon}`
                    );

                const data =
                    await response.json();

                document.getElementById(
                    "cityName"
                ).textContent =
                    data.city;

                document.getElementById(
                    "temperature"
                ).textContent =
                    data.temperature;

                document.getElementById(
                    "condition"
                ).textContent =
                    data.condition;

                document.getElementById(
                    "humidity"
                ).textContent =
                    data.humidity;

                document.getElementById(
                    "windSpeed"
                ).textContent =
                    data.windSpeed;

                const weatherIcon =
    document.getElementById("weatherIcon");

weatherIcon.src =
    "https:" + data.icon;

weatherIcon.style.display =
    "block";

                document.getElementById(
                    "lastUpdated"
                ).textContent =
                    data.lastUpdated;

            } catch(error) {

                console.error(error);

                alert(
                    "Failed to load location weather."
                );
            }
        },

        () => {

            alert(
                "Location permission denied."
            );
        }
    );
}

async function fetchSuggestions() {

    const query =
        document.getElementById(
            "cityInput"
        ).value;

    if(query.length < 2) {

        document.getElementById(
            "suggestions"
        ).innerHTML = "";

        return;
    }

    try {

        const response =
            await fetch(
                `/api/suggestions?query=${query}`
            );

        const cities =
            await response.json();

        let html = "";

        cities.slice(0,5).forEach(
            city => {

            html += `
                <div
                    class="suggestion-item"
                    onclick="selectCity('${city.name}')">

                    ${city.name},
                    ${city.region},
                    ${city.country}

                </div>
            `;
        });

        document.getElementById(
            "suggestions"
        ).innerHTML =
            html;

    }
    catch(error) {

        console.error(error);
    }
}

function selectCity(city) {

    document.getElementById(
        "cityInput"
    ).value = city;

    document.getElementById(
        "suggestions"
    ).innerHTML = "";

    getWeather();
}