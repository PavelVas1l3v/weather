
const Weather = ({weather,message}) => {
    if (message) {return(<div className={'error'}>{message}</div>)}

    return (
        <div className={'infoWeath'}>
            <p>Location: {weather.country},{weather.city} </p>
            <p>Temp: {(Math.round(weather.temp)?Math.round(weather.temp):"")} </p>
            <p>Pressure: {weather.pressure} </p>
            <p>Sunset: {(weather.sunset)?.toLocaleTimeString(`${weather.country}`)}</p>
        </div>
    );
};

export default Weather;