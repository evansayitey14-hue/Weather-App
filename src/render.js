export function renderData(data){
    const address = document.getElementById('address');
    const date = document.querySelector('.date');
    const currentWeatherLogo = document.querySelector('.currentWeatherLogo');
    const latitude = document.querySelector('.tempDigit');
    const weatherDescription = document.querySelector('.weatherDescription');
    const weatherCondition = document.querySelector('.weatherCondition');
    const feelsLike = document.querySelector('.degree');
    const rainProb = document.querySelector('.percentage');
    const sunrise = document.querySelector('.sunriseTime');
    const sunset = document.querySelector('.sunsetTime');
    const visibility = document.querySelector('.visibilityDistance');
    const humidity = document.querySelector('.Hpercentage');
    const section = document.getElementById('sevenDaysForecast');
    //console.log(currentWeatherLogo.textContent = '☁️');

    

    address.textContent = data.address;
    date.textContent = new Date();
    latitude.textContent = Math.round(data.latitude);
    weatherDescription.textContent = data.description;
    weatherCondition.textContent = data.currentConditions.conditions ;
    feelsLike.textContent = data.currentConditions.feelslike ;
    rainProb.textContent = data.currentConditions.precipprob + '%';
    sunrise.textContent = data.currentConditions.sunrise + 'AM';
    sunset.textContent = data.currentConditions.sunset + 'PM';
    visibility.textContent = data.currentConditions.visibility + 'Km';
    humidity.textContent = data.currentConditions.humidity + '%';
    

   
         
    if(weatherCondition.textContent === 'Partially cloudy'){
        currentWeatherLogo.textContent = '⛅';
        const angle = '90deg';
        const colorOne ='rgb(109, 109, 221)'; 
        const colorTwo = 'rgb(184, 182, 105)'; 
        document.body.style.background = `linear-gradient(${angle}, ${colorOne}, ${colorTwo})`;
    }else if(weatherCondition.textContent === 'Rain, Overcast' || 'Rain'){
        currentWeatherLogo.textContent ='🌧️';
        const angle = '90deg';
        const colorOne = '#152044ff'; 
        const colorTwo = '#1e555cff'; 
        document.body.style.background = `linear-gradient(${angle}, ${colorOne}, ${colorTwo})`;
    }else if(weatherCondition.textContent === 'Clear'){
        currentWeatherLogo.textContent ='☀️';
    }else if(weatherCondition.textContent === 'sunny, Overcast'){
        currentWeatherLogo.textContent = '☁️';
    }else if(weatherCondition.textContent === 'Snow' || 'Snow, Overcast'){
        currentWeatherLogo.textContent = '❄️';
        const angle = '90deg';
        const colorOne = '#182f5aff'; 
        const colorTwo = '#acb2b3ff'; 
        document.body.style.background = `linear-gradient(${angle}, ${colorOne}, ${colorTwo})`;
    }else if(weatherCondition.textContent === 'Night'){
        currentWeatherLogo.textContent = '🌙';
        const angle = '90deg';
        const colorOne = '#010614ff'; 
        const colorTwo = '#12136dff'; 
        document.body.style.background = `linear-gradient(${angle}, ${colorOne}, ${colorTwo})`;
    }

    


  




    






}