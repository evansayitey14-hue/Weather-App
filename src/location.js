 import { renderData } from './render.js';  
 export async function getLocation(city){
    let params = encodeURIComponent(city);
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${params}?key=7XQ5WJ72JYA9KVKJU2LHFJSC8`

    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Response status ${response.status}`);
        }

        const results = await response.json();
        renderData(results);
        

    }
    catch{
        (error) => {
            console.log(error.message);
        }
    }
 }

