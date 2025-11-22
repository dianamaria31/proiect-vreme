function windToKmPerHour(meterPerSec) {
    return Math.round((meterPerSec * 3600) / 1000);
}

function getWeatherIcon(iconCode) {
    return `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
