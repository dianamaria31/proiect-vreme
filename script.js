
const API_KEY = "f5e46ce90695fbfbe827ad8653e3cd89";


function windToKmPerHour(meterPerSec) {
    return Math.round((meterPerSec * 3600) / 1000);
}

function getWeatherIcon(iconCode) {
    return `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function getDayOfTheWeek(utc) {
    const date = new Date(utc * 1000);
    const days = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'];
    return days[date.getDay()];
}

function getHour(utc) {
    const date = new Date(utc * 1000);
    let hours = date.getHours();
    if (hours < 10) hours = "0" + hours;

    let minutes = date.getMinutes();
    if (minutes < 10) minutes = "0" + minutes;

    return `${hours}:${minutes}`;
}

function getCurrentWeatherEndpoint(city) {
    return `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
}

function getForecastEndpoint(city) {
    return `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
}


async function displayCurrentWeather(city = "București") {
    try {
        const response = await fetch(getCurrentWeatherEndpoint(city));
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
    } catch (error) {
        console.error("Eroare la preluarea vremii curente:", error);
    }
}


async function displayForecast(city = "București") {
    try {
        const response = await fetch(getForecastEndpoint(city));
        const data = await response.json();

        const container = document.querySelector(".weather-forecast");
        container.innerHTML = "";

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
    } catch (error) {
        console.error("Eroare la preluarea prognozei:", error);
    }
}


const cityButtons = document.querySelectorAll(".dropdown-menu button");
cityButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const city = button.textContent.trim();
        document.querySelector(".current-city").textContent = city;

        displayCurrentWeather(city);
        displayForecast(city);
    });
});


displayCurrentWeather("București");
displayForecast("București");
