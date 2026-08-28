function processWeatherData(data) {
    const current = data.currentConditions;

    const forecast = data.days.slice(0, 7).map((day) => {
        return {
            date: day.datetime,
            temperature: day.temp,
            maxTemperature: day.tempmax,
            minTemperature: day.tempmin,
            condition: day.conditions,
            icon: day.icon,
        };
    });

    return {
        location: data.resolvedAddress,
        temperature: current.temp,
        feelsLike: current.feelslike,
        humidity: current.humidity,
        windSpeed: current.windspeed,
        uvIndex: current.uvindex,
        condition: current.conditions,
        icon: current.icon,
        forecast,
    };
}

export { processWeatherData };

