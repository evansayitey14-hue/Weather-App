import './CSS/index.css';
import {getLocation} from './location.js'
 


const location = document.getElementById('location');
const button = document.getElementById('locationBtn');
    

button.addEventListener('click',(event) => {
        event.preventDefault();
        const city = location.value.toLowerCase().trim().toString();
        getLocation(city);
        
})

   






