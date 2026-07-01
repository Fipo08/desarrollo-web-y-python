// Tu llave de WeatherAPI.com
const apiKey = "af1e628f77bc4755a2a165846252411";

// URL base específica para esta API
const apiUrl = "https://api.weatherapi.com/v1/current.json?key=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    try {
        // Hacemos la petición a WeatherAPI
        // La URL se ve así: .../current.json?key=TU_LLAVE&q=Madrid
        const response = await fetch(apiUrl + apiKey + `&q=${city}`);

        // Si la ciudad no existe (Error 400 en esta API suele ser "Bad Request" o ubicación no encontrada)
        if (!response.ok) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
            return; // Salimos de la función
        }

        const data = await response.json();

        // 1. Nombre de la ciudad y país
        document.querySelector(".city").innerHTML = data.location.name;

        // 2. Temperatura (usamos temp_c que viene directo en grados Celsius)
        document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "°C";

        // 3. Humedad
        document.querySelector(".humidity").innerHTML = data.current.humidity + "%";

        // 4. Viento (usamos wind_kph para km/h)
        document.querySelector(".wind").innerHTML = data.current.wind_kph + " km/h";

        // 5. ICONO (¡La mejor parte de esta API!)
        // La API nos devuelve algo como "//cdn.weatherapi.com/..."
        // Así que solo le agregamos "https:" al principio.
        weatherIcon.src = "https:" + data.current.condition.icon;

        // Mostramos la tarjeta de clima y ocultamos el error
        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

    } catch (error) {
        console.error("Hubo un error en la conexión:", error);
    }
}

// Evento click del botón
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Evento tecla Enter en el input
searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});