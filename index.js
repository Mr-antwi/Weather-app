const weatherForm = document.querySelector(".weatherForm");
const cityDisplay = document.querySelector(".cityDisplay");
const card = document.querySelector(".card");
const apiKey = "25b637590eb54e8c3d0995c43acde1c6";


weatherForm.addEventListener("submit", async event=>{
    event.preventDefault();

    const city = cityDisplay.value;
    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);
        }
    }
    else{
        displayError("⚠️ Please enter a city")
    }

});

async function getWeatherData(city){
    const upiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    const response = await fetch(upiUrl);
    if(!response.ok){
        throw new Error("❌ Could not fetch weather data");
    }
    return response.json();
}

function displayWeatherInfo(data){
    const{name: city , main: {temp, humidity}, weather:[{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    cityDisplay.textContent = city;
    cityDisplay.classList.add("cityDisplay");
    card.appendChild(cityDisplay);

    const tempDisplay = document.createElement("p");
    tempDisplay.textContent = `${((temp - 273.15) * 9/5 + 32).toFixed(1)}°C`;
    tempDisplay.classList.add("tempDisplay");
    card.appendChild(tempDisplay);

    const humidityDisplay = document.createElement("p");
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    humidityDisplay.classList.add("humidityDisplay");
    card.appendChild(humidityDisplay);

    const weatherDescription = document.createElement("p");
    weatherDescription.textContent = description;
    weatherDescription.classList.add("weatherDescription");
    card.appendChild(weatherDescription);

    const weatherEmoji = document.createElement("p");
    weatherEmoji.textContent = getWeatherEmoji(id);
    weatherEmoji.classList.add("weatherEmoji");
    card.appendChild(weatherEmoji);

    console.log(data);
}

function getWeatherEmoji(weatherId){

   switch(true){
    case (weatherId >= 200 && weatherId < 300):
        return "🌩️";
    case (weatherId >= 300 && weatherId < 400):
        return "🌦️";
    case (weatherId >= 500 && weatherId < 600):
        return "⛈️";
    case (weatherId >= 600 && weatherId < 700):
        return "🌨️";
    case (weatherId >= 700 && weatherId < 800):
        return "☁️";
    case (weatherId === 800):
        return "☀️";
    case (weatherId >= 801 && weatherId < 810):
        return "☁️";
    
    default:
        return "?"
        
   }
}

function displayError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}