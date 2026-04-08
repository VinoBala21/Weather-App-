const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');

const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');

const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const city_name = document.getElementById('city-name');
const feels_like = document.getElementById('feels-like');

const date_time = document.getElementById('date-time');

const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

const api_key = "579bca62bad242802015f282a44fbe14";

async function checkWeather(city){

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

const weather_data = await fetch(url).then(res => res.json());

if(weather_data.cod === "404"){
location_not_found.style.display="flex";
weather_body.style.display="none";
return;
}

location_not_found.style.display="none";
weather_body.style.display="flex";

city_name.innerHTML = weather_data.name;

temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;

description.innerHTML = weather_data.weather[0].description;

feels_like.innerHTML = `${Math.round(weather_data.main.feels_like)}°C`;

humidity.innerHTML = `${weather_data.main.humidity}%`;

wind_speed.innerHTML = `${(weather_data.wind.speed * 3.6).toFixed(1)} Km/h`;

/* weather icon */

switch(weather_data.weather[0].main){

case 'Clouds':
weather_img.src="img/cloud.png";
break;

case 'Clear':
weather_img.src="img/clear.png";
break;

case 'Rain':
weather_img.src="img/rain.png";
break;

case 'Mist':
weather_img.src="img/mist.png";
break;

case 'Snow':
weather_img.src="img/snow.png";
break;

default:
weather_img.src="img/cloud.png";

}

/* change background */
changeBackground(weather_data.weather[0].main);

}

/* background change */
function changeBackground(weather){

document.body.style.backgroundSize="cover";
document.body.style.backgroundPosition="center";
document.body.style.backgroundRepeat="no-repeat";

if(weather==="Clear"){
document.body.style.backgroundImage="url('images/sunny-bg.jpg')";
}
else if(weather==="Rain"){
document.body.style.backgroundImage="url('images/rain-bg.jpg')";
}
else if(weather==="Clouds"){
document.body.style.backgroundImage="url('images/cloud-bg.jpg')";
}
else if(weather==="Snow"){
document.body.style.backgroundImage="url('images/snow-bg.jpg')";
}
else if(weather==="Mist"){
document.body.style.backgroundImage="url('images/mist-bg.jpg')";
}
else{
document.body.style.backgroundImage="url('images/default.jpg')";
}

}

/* search button */
searchBtn.addEventListener('click',()=>{
checkWeather(inputBox.value);
});

/* enter key */
inputBox.addEventListener("keypress",function(event){
if(event.key==="Enter"){
checkWeather(inputBox.value);
}
});

/* date time */
function updateTime(){
const now=new Date();
date_time.innerHTML=now.toLocaleString();
}

setInterval(updateTime,1000);
