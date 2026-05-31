document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("forecastBtn")
        .addEventListener(
            "click",
            getForecast
        );

    document
        .getElementById("forecastLocationBtn")
        .addEventListener(
            "click",
            getLocationForecast
        );

    document
        .getElementById("forecastCity")
        .addEventListener(
            "keypress",
            function(event){

                if(event.key==="Enter"){
                    getForecast();
                }
            }
        );

        document
    .getElementById("forecastCity")
    .addEventListener(
        "input",
        fetchForecastSuggestions
    );
});

async function getForecast(){

    const city =
        document.getElementById(
            "forecastCity"
        ).value;

    if(city.trim()===""){

        alert("Enter city name");

        return;
    }

    try{

        const response =
            await fetch(
                `/api/forecast?city=${city}`
            );

        const data =
            await response.json();

        renderForecast(data);

    }catch(error){

        console.error(error);

        alert("Failed to load forecast");
    }
}

async function getLocationForecast(){

    if(!navigator.geolocation){

        alert("Geolocation not supported");

        return;
    }

    navigator.geolocation.getCurrentPosition(

        async(position)=>{

            const lat =
                position.coords.latitude;

            const lon =
                position.coords.longitude;

            try{

                const response =
                    await fetch(
                        `/api/forecast?city=${lat},${lon}`
                    );

                const data =
                    await response.json();

                renderForecast(data);

            }catch(error){

                console.error(error);

                alert("Failed to load forecast");
            }
        },

        ()=>{

            alert(
                "Location permission denied"
            );
        }
    );
}

function renderForecast(data){

    const days =
        data.forecast.forecastday;

    let html = "";

    days.forEach(day => {

        html += `

        <div class="forecast-card">

            <h3>
                ${day.date}
            </h3>

            <img
                src="https:${day.day.condition.icon}"
                alt="weather">

            <h2>
                ${day.day.condition.text}
            </h2>

            <p>
                🌡 Max:
                ${day.day.maxtemp_c}°C
            </p>

            <p>
                ❄ Min:
                ${day.day.mintemp_c}°C
            </p>

            <p>
                💧 Humidity:
                ${day.day.avghumidity}%
            </p>

            <p>
                🌧 Rain:
                ${day.day.daily_chance_of_rain}%
            </p>

            <p>
                🌬 Wind:
                ${day.day.maxwind_kph} km/h
            </p>

        </div>
        `;
    });

    document
        .getElementById(
            "forecastContainer"
        )
        .innerHTML = html;
}

async function fetchForecastSuggestions() {

    const query =
        document.getElementById(
            "forecastCity"
        ).value;

    if(query.length < 2){

        document.getElementById(
            "forecastSuggestions"
        ).innerHTML = "";

        return;
    }

    try{

        const response =
            await fetch(
                `/api/suggestions?query=${query}`
            );

        const cities =
            await response.json();

        let html = "";

        cities.slice(0,5).forEach(city => {

            html += `
                <div
                    class="suggestion-item"
                    onclick="selectForecastCity('${city.name}')">

                    ${city.name},
                    ${city.region},
                    ${city.country}

                </div>
            `;
        });

        document.getElementById(
            "forecastSuggestions"
        ).innerHTML = html;

    }catch(error){

        console.error(error);
    }
}

function selectForecastCity(city){

    document.getElementById(
        "forecastCity"
    ).value = city;

    document.getElementById(
        "forecastSuggestions"
    ).innerHTML = "";

    getForecast();
}