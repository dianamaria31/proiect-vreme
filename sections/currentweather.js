async function displayCurrentWeather(city = "București") {
    const endpoint = getCurrentWeatherEndpoint(city);
    const response = await fetch(endpoint);
    const data = await response.json();

    const { name, dt, main, weather, wind } = data;
    const day = getDayOfTheWeek(dt);
    const hours = getHour(dt);
    const temperature = Math.round(main.temp);
    const realFeel = Math.round(main.feels_like);
    const weatherDescription = weather[0].description;
    const weatherIcon = getWeatherIcon(weather[0].icon);
    const windSpeed = windToKmPerHour(wind.speed);

    const container = document.querySelector(".current-weather");
    container.innerHTML = `
        <div class="px-3">
            <div class="fs-2 mb-2"><strong>${name}</strong></div>
            <div class="fs-4"><strong>${day}</strong>, ${hours}</div>
            <div class="d-flex align-items-center justify-content-center">
                <strong class="fs-1">${temperature}°C</strong>
                <img src="${weatherIcon}" alt="Weather icon"/>
            </div>
        </div>
        <div class="px-3">
            <p class="fs-5">Real feel: <strong>${realFeel}°C</strong></p>
            <p class="fs-5 text-capitalize"><strong>${weatherDescription}</strong></p>
            <p class="fs-5">Vânt: <strong>${windSpeed} km/h</strong></p>
        </div>
    `;
}


function getForecastEndpoint(city) {
    return `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
}


async function displayForecast(city) {
    const endpoint = getForecastEndpoint(city);
    const response = await fetch(endpoint);
    const data = await response.json();

    const container = document.querySelector(".weather-forecast");
    container.innerHTML = ""; // golim secțiunea

   
    const forecastPerDay = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    forecastPerDay.forEach(item => {
        const day = getDayOfTheWeek(item.dt);
        const temp = Math.round(item.main.temp);
        const icon = getWeatherIcon(item.weather[0].icon);
        const description = item.weather[0].description;

        container.innerHTML += `
            <div class="card text-center m-2 p-2" style="width: 120px;">
                <h5>${day}</h5>
                <img src="${icon}" alt="icon" />
                <p>${temp}°C</p>
                <p class="text-capitalize">${description}</p>
            </div>
        `;
    });
}


const cityButtons = document.querySelectorAll(".dropdown-item");
cityButtons.forEach(button => {
    button.addEventListener("click", () => {
        const city = button.textContent;
        document.getElementById("current-city").textContent = city;
        displayCurrentWeather(city);
        displayForecast(city);
    });
});


displayCurrentWeather();
displayForecast("București");
