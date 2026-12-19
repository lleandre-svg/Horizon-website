document.addEventListener("DOMContentLoaded", function () {

    const cityInput = document.getElementById("cityInput");
    const searchButton = document.getElementById("searchWeather");
    const weatherResults = document.getElementById("weatherResults");
    const forecastList = document.getElementById("forecastList");
    const weatherMessage = document.getElementById("weatherMessage");

   
       function getWeatherDescription(code) {
        "Partialy-clear";
        "Forgy";
        "Rainy";
        "Snow";
        "Thunderstormes";

       }

    // Search for a city and retrieve its coordinates
     function getWeather() {

        const city = cityInput.value.trim();

        if (city === "") {
            weatherMessage.textContent = "Please enter a city name.";
            return;
        }


                forecastDay.textContent =
                    date + " - " +
                    getWeatherDescription(daily.weather_code[i]) +
                    " | High: " +
                    Math.round(daily.temperature_2m_max[i]) + "°F" +
                    " | Low: " +
                    Math.round(daily.temperature_2m_min[i]) + "°F" +
                    " | Rain chance: " +
                    (daily.precipitation_probability_max[i] ?? "N/A") + "%";

                forecastList.appendChild(forecastDay);
            }

            weatherResults.hidden = false;
            weatherMessage.textContent =
                "Weather forecast successfully loaded.";


    // Search when the button is clicked
    searchButton.addEventListener("click", getWeather);

    // Also allow the user to press Enter
    cityInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            getWeather();
        }

    });

});

