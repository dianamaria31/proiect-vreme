function getDayOfTheWeek(utc) {
    const date = new Date(utc * 1000);
    const days = ['Duminica', 'Luni', 'Marti', 'Miercuri', 'Joi', 'Vineri', 'Sambata'];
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
