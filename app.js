const searchBtn = document.getElementById('searchBtn');
      const searchInput = document.getElementById('search-input');
      const main = document.querySelector('.main');
      const errorMessage = document.getElementById('errorMessage');

      
      const currentTemp = document.getElementById('currentTemp');
      const tempValue = document.getElementById('tempValue');
      const weatherCondition = document.getElementById('weatherCondition');
      const weatherIcon = document.getElementById('weatherIcon');
      const locationElement = document.getElementById('location');
      const currentDate = document.getElementById('currentDate');
      const currentTime = document.getElementById('currentTime');
      const feelsLike = document.getElementById('feelsLike');
      const humidity = document.getElementById('humidity');
      const windSpeed = document.getElementById('windSpeed');
      const visibility = document.getElementById('visibility');
      const pressure = document.getElementById('pressure');
      const forecastContainer = document.getElementById('forecastContainer');

      const apiKey = '3b0c9544e249419abeb200322251812';
      let isCelsius = true;
      let currentWeatherData = null;

      
      searchBtn.addEventListener('click', handleSearch);
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
      });
      
     
      
      document.addEventListener('DOMContentLoaded', () => {
        getWeather('Karachi');
        updateDateTime();
      
        setInterval(updateDateTime, 60000);
      });

      
      function handleSearch() {
        const city = searchInput.value.trim();
        if (!city) {
          showError("Please enter a city name");
          return;
        }
        getWeather(city);
      }

      async function getWeather(city = 'Karachi') {
      
        main.innerHTML = `
          <div class="spinner-center text-center py-5">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-3">Loading weather data for ${city}...</p>
          </div>
        `;
        
        errorMessage.style.display = 'none';

        try {
      
          const currentUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
          const currentRes = await fetch(currentUrl);

          if (!currentRes.ok) {
            if (currentRes.status === 400) {
              throw new Error("City not found. Please check the city name and try again.");
            }
            throw new Error("Network response was not ok.");
          }

          const currentData = await currentRes.json();
          console.log('Current Weather Data:', currentData);
          
      
          const forecastUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5&aqi=yes&alerts=yes`;
          const forecastRes = await fetch(forecastUrl);
          
          if (!forecastRes.ok) {
            throw new Error("Failed to fetch forecast data.");
          }
          
          const forecastData = await forecastRes.json();
          console.log('Forecast Data:', forecastData);

      
          currentWeatherData = {
            current: currentData.current,
            location: currentData.location,
            forecast: forecastData.forecast
          };

      
          updateWeatherUI();
          
        } catch (error) {
          console.error('Error fetching weather data:', error);
          showError(error.message);
      
          loadDefaultWeather(city);
        }
      }

      function updateWeatherUI() {
        if (!currentWeatherData) return;

        const { current, location, forecast } = currentWeatherData;
        
      
        locationElement.textContent = `${location.name}, ${location.country}`;
      
        updateTemperatureDisplay();
      
        weatherCondition.textContent = current.condition.text;
        
      
        updateWeatherIcon(current.condition.icon);
        
      
        humidity.textContent = `${current.humidity}%`;
        windSpeed.textContent = `${current.wind_kph} km/h`;
        visibility.textContent = `${(current.vis_km).toFixed(1)} km`;
        pressure.textContent = `${current.pressure_mb} mb`;
        
      
        updateForecastUI(forecast.forecastday);
        
      
        restoreMainContent();
      }

      function updateTemperatureDisplay() {
        if (!currentWeatherData) return;

        const current = currentWeatherData.current;
        let temp, feelsLikeTemp;

        if (isCelsius) {
          temp = current.temp_c;
          feelsLikeTemp = current.feelslike_c;
          currentTemp.textContent = `${Math.round(temp)}°C`;
          tempValue.textContent = `${Math.round(temp)}°C`;
          feelsLike.textContent = `${Math.round(feelsLikeTemp)}°C`;
        } else {
          temp = current.temp_f;
          feelsLikeTemp = current.feelslike_f;
          currentTemp.textContent = `${Math.round(temp)}°F`;
          tempValue.textContent = `${Math.round(temp)}°F`;
          feelsLike.textContent = `${Math.round(feelsLikeTemp)}°F`;
        }
      }



      function updateWeatherIcon(iconCode) {
      
        const iconMap = {
          '1000': 'bi-brightness-high', 
          '1003': 'bi-cloud-sun', 
          '1006': 'bi-cloud', 
          '1009': 'bi-clouds', 
          '1030': 'bi-cloud-haze', 
          '1063': 'bi-cloud-drizzle', 
          '1066': 'bi-snow', 
          '1069': 'bi-cloud-sleet', 
          '1072': 'bi-cloud-drizzle', 
          '1087': 'bi-cloud-lightning', 
          '1114': 'bi-wind', 
          '1117': 'bi-snow', 
          '1135': 'bi-cloud-fog', 
          '1147': 'bi-cloud-fog', 
          '1150': 'bi-cloud-drizzle', 
          '1153': 'bi-cloud-drizzle', 
          '1168': 'bi-cloud-drizzle', 
          '1171': 'bi-cloud-drizzle', 
          '1180': 'bi-cloud-drizzle', 
          '1183': 'bi-cloud-rain', 
          '1186': 'bi-cloud-rain-heavy', 
          '1189': 'bi-cloud-rain', 
          '1192': 'bi-cloud-rain-heavy', 
          '1195': 'bi-cloud-rain-heavy', 
          '1198': 'bi-cloud-drizzle', 
          '1201': 'bi-cloud-drizzle', 
          '1204': 'bi-cloud-sleet', 
          '1207': 'bi-cloud-sleet', 
          '1210': 'bi-snow', 
          '1213': 'bi-snow', 
          '1216': 'bi-snow', 
          '1219': 'bi-snow', 
          '1222': 'bi-snow', 
          '1225': 'bi-snow', 
          '1237': 'bi-cloud-hail', 
          '1240': 'bi-cloud-rain', 
          '1243': 'bi-cloud-rain-heavy', 
          '1246': 'bi-cloud-rain-heavy', 
          '1249': 'bi-cloud-sleet', 
          '1252': 'bi-cloud-sleet', 
          '1255': 'bi-snow', 
          '1258': 'bi-snow', 
          '1261': 'bi-cloud-hail', 
          '1264': 'bi-cloud-hail', 
          '1273': 'bi-cloud-lightning-rain', 
          '1276': 'bi-cloud-lightning-rain', 
          '1279': 'bi-cloud-lightning-rain', 
          '1282': 'bi-cloud-lightning-rain' 
        };
        
      
        const iconNumber = iconCode.replace('//cdn.weatherapi.com/weather/64x64/', '').replace('.png', '').replace('day/', '').replace('night/', '');
        const iconClass = iconMap[iconNumber] || 'bi-cloud';
        
        const isDay = currentWeatherData.current.is_day;
        let finalIconClass = iconClass;
        
      
        if (iconClass === 'bi-brightness-high' && !isDay) {
          finalIconClass = 'bi-moon';
        } else if (iconClass === 'bi-cloud-sun' && !isDay) {
          finalIconClass = 'bi-cloud-moon';
        }
        
        weatherIcon.innerHTML = `<i class="bi ${finalIconClass} fs-1"></i>`;
      }

      function updateForecastUI(forecastDays) {
        forecastContainer.innerHTML = '';
        
      
        for (let i = 1; i <= 5 && i < forecastDays.length; i++) {
          const day = forecastDays[i];
          const date = new Date(day.date);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          
      
          let maxTemp, minTemp;
          if (isCelsius) {
            maxTemp = Math.round(day.day.maxtemp_c);
            minTemp = Math.round(day.day.mintemp_c);
          } else {
            maxTemp = Math.round(day.day.maxtemp_f);
            minTemp = Math.round(day.day.mintemp_f);
          }
          
      
          const forecastCard = document.createElement('div');
          forecastCard.className = 'col-md col-sm-6 mb-3';
          forecastCard.innerHTML = `
            <div class="days-card py-3 text-center">
              <h3>${dayName}</h3>
              <i class="bi ${getForecastIconClass(day.day.condition.icon)} fs-1"></i>
              <div class="show-temp d-flex gap-2 justify-content-center align-items-center">
                <h5 class="mb-0">${maxTemp}°</h5>
                <span class="text-muted">${minTemp}°</span>
              </div>
              <p class="mt-2 small">${day.day.condition.text}</p>
            </div>
          `;
          
          forecastContainer.appendChild(forecastCard);
        }
        
      
        while (forecastContainer.children.length < 5) {
          const placeholder = document.createElement('div');
          placeholder.className = 'col-md col-sm-6 mb-3';
          placeholder.innerHTML = `
            <div class="days-card py-3 text-center">
              <h3>--</h3>
              <i class="bi bi-cloud fs-1"></i>
              <div class="show-temp d-flex gap-2 justify-content-center">
                <h5>--°</h5>
                <span>--°</span>
              </div>
              <p class="mt-2 small">No data</p>
            </div>
          `;
          forecastContainer.appendChild(placeholder);
        }
      }

      function getForecastIconClass(iconUrl) {
      
        if (iconUrl.includes('sunny') || iconUrl.includes('clear')) {
          return 'bi-brightness-high';
        } else if (iconUrl.includes('partly')) {
          return 'bi-cloud-sun';
        } else if (iconUrl.includes('cloudy') || iconUrl.includes('overcast')) {
          return 'bi-clouds';
        } else if (iconUrl.includes('rain') || iconUrl.includes('drizzle')) {
          return 'bi-cloud-rain';
        } else if (iconUrl.includes('snow')) {
          return 'bi-snow';
        } else if (iconUrl.includes('thunder') || iconUrl.includes('storm')) {
          return 'bi-cloud-lightning';
        } else if (iconUrl.includes('mist') || iconUrl.includes('fog')) {
          return 'bi-cloud-fog';
        } else {
          return 'bi-cloud';
        }
      }

      function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        currentDate.textContent = now.toLocaleDateString('en-US', options);
        currentTime.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      }

      function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        restoreMainContent();
      }

      function restoreMainContent() {
      
        const mainContent = `
          <div class="error-message" id="errorMessage"></div>
          <section class="container">
            <div class="row">
              <div class="col-12 hero mt-2">
                <div class="hero d-flex flex-column py-5 align-items-center justify-content-center">
                  <h1>Your Weather, Right Now</h1>
                  <p class="mt-2">Get accurate weather forecasts for any city worldwide</p>
                  <div class="input-group mt-4">
                    <div class="input-style">
                      <i class="bi fs-4 bi-geo-alt"></i>
                      <input type="search" id="search-input" placeholder="Search for a city" value="${searchInput.value}">
                    </div>
                    <div class="search-btn">
                      <button class="bg-primary" id="searchBtn"><i class="bi bi-search"></i> &nbsp;Search</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          ${document.querySelector('.hero2').outerHTML}
          ${document.querySelector('.hero3:first-of-type').outerHTML}
          ${document.querySelector('.hero3:last-of-type').outerHTML}
        `;
        
      
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') handleSearch();
        });
      }

     
        updateWeatherUI();
        showError("Using sample data. Please check your API key or internet connection.");
      
