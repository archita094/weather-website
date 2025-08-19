const weatherForm=document.querySelector(".weatherForm");
const cityInput=document.querySelector(".cityInput");
const card=document.querySelector(".card");
const apikey="21ffc6966311b0b31c68d5f3219303a9";

weatherForm.addEventListener("submit", async event =>  {
  event.preventDefault();
  const city=cityInput.value;
  if(city)
  {
    try { 
        const weatherData=await getWeatherData(city);
        displayWeatherInfo(weatherData);
        
    } catch (error) {
        console.log(error);
        displayError(error);
    }
  }
  else{
    displayError("Please enter a city");
}
});
async function getWeatherData (city) {
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response = await fetch(apiurl);
if (!response.ok) throw new Error("Could not fetch");
const data = await response.json();
console.log(data);
return data;
}
function displayWeatherInfo (data) {
   const {name:city,
    main: {temp, humidity},
    weather: [{description,id}] }=data;

    card.textContent="";
    card.style.display="flex";

    const citydisplay=document.createElement("h1");
    const tempdisplay=document.createElement("p");
    const humiditydisplay=document.createElement("p");
    const descdisplay=document.createElement("p");
    const weatherEmoji=document.createElement("p");

    citydisplay.textContent=city;
    tempdisplay.textContent=`${(temp-273.15).toFixed(1)}°C`;
    humiditydisplay.textContent=`Humidity: ${humidity}%`;
    descdisplay.textContent=description;
    weatherEmoji.textContent=getWeatherEmoji(id);

    citydisplay.classList.add("citydisplay");
    tempdisplay.classList.add("tempdisplay");
    humiditydisplay.classList.add("humiditydisplay");
    descdisplay.classList.add("descdisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
    card.appendChild(humiditydisplay);
    card.appendChild(descdisplay);
    card.appendChild(weatherEmoji );
  
}
function getWeatherEmoji (weatherID) {
    switch(true)
    {
        case(weatherID>=200 && weatherID<300):
        return "⛈️";
        case(weatherID>=300 && weatherID<400):
        return "🌧️";
        case(weatherID>=500 && weatherID<600):
        return "🌦️";
        case(weatherID>=600 && weatherID<700):
        return "❄️";
        case(weatherID>=700 && weatherID<800):
        return "☁️";
        case(weatherID==800):
        return "☀️";
        case(weatherID>=801 && weatherID<810):
        return "⛅";
        default:
            return "❓";
    }
}
function displayError(message){
    const errorDisplay=document.createElement("p");
    errorDisplay.textContent= message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent="";
    card.style.display="flex";
    card.appendChild(errorDisplay);
}