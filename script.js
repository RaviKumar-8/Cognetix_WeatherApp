const apiKey = "3a9740634bd0723807145522bab8156e"; // <--- DOUBLE CHECK THIS!
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const weatherIcon = document.querySelector(".weather-icon");
const unitToggle = document.querySelector("#unitToggle");
const weatherDiv = document.querySelector(".weather");
const errorDiv = document.querySelector(".error");

let currentTempCelsius = 0;
let isCelsius = true;

async function checkWeather(city) {
    // 1. Check if input is empty
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        // 2. specific check for API Key errors (401)
        if (response.status === 401) {
            alert("API Key Error! Check if your key is correct and activated. (New keys take 10-15 mins to work).");
            return;
        }

        // 3. Check for invalid city name (404)
        if (response.status === 404) {
            errorDiv.style.display = "block";
            weatherDiv.style.display = "none";
            return;
        }

        const data = await response.json();

        // If we get here, the data is good!
        console.log(data); // View this in Console to see the data

        // Update Text
        document.querySelector(".city").innerHTML = data.name;
        currentTempCelsius = data.main.temp;
        document.querySelector(".temp").innerHTML = Math.round(currentTempCelsius) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        // Update Icon
        const weatherCondition = data.weather[0].main;
        if (weatherCondition === "Clouds") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
        } else if (weatherCondition === "Clear") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
        } else if (weatherCondition === "Rain") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
        } else if (weatherCondition === "Drizzle") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";
        } else if (weatherCondition === "Mist") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
        }

        // Show the weather div and hide error
        weatherDiv.style.display = "block";
        errorDiv.style.display = "none";
        
        // Reset toggle
        isCelsius = true;
        unitToggle.innerHTML = "Switch to °F";

    } catch (error) {
        console.error("Network Error:", error);
        alert("Something went wrong! Check your internet connection.");
    }
}

// Toggle Function
unitToggle.addEventListener("click", () => {
    const tempElement = document.querySelector(".temp");
    if (isCelsius) {
        let fahrenheit = (currentTempCelsius * 9/5) + 32;
        tempElement.innerHTML = Math.round(fahrenheit) + "°F";
        unitToggle.innerHTML = "Switch to °C";
        isCelsius = false;
    } else {
        tempElement.innerHTML = Math.round(currentTempCelsius) + "°C";
        unitToggle.innerHTML = "Switch to °F";
        isCelsius = true;
    }
});

// Event Listeners
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});