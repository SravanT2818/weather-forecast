async function getweather() {

    let city = document.getElementById("cityInput").value;

    let apiKey = "314c006068c7e5e775d4806d1852e9ed";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();

    console.log(data);

    document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}</h2>
        <p>🌡 ${data.main.temp} °C</p>
        <p>☁ ${data.weather[0].main}</p>
    `;
}