// Get the user actual location
let currentMarker = null;
function getLocation(centerMap) {
    if ("geolocation" in navigator) {
    navigator.geolocation.watchPosition(
        position => {

            // Initiate the coords values
            lat = position.coords.latitude;
            lng = position.coords.longitude; 

            if(currentMarker === null){
                currentMarker = L.marker([lat, lng], {icon: currentIcon}).addTo(map);
                if(centerMap){
                    map.setView([lat, lng], 13);
                }
            }else{
                currentMarker.setLatLng([lat,lng]);
            }
            
        },
        (error) => { // When coords cannot be found or locate
            console.log(error.message);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0});
    } else{ // When the browser does not support the geolocation option
        console.log("Cannot locate current Position");
    }
}

// Map Initialization
const map = L.map('map').setView([49.8880, -119.4960], 12);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Defining the icon  class
var PlaceIcon = L.Icon.extend({
    options: {
        iconSize: [30,40],
        iconAnchor: [15,40]
    }
});

// Defining Icon variables
var currentIcon = new PlaceIcon({iconUrl: 'images/Current_Pin.png'}),
    savedIcon = new PlaceIcon({iconUrl: 'images/Saved_Pin.png'}),
    secretIcon = new PlaceIcon({
        iconUrl: 'images/Secret_Pin.png',
        iconSize: [40,40],
        iconAnchor: [20,40]
    });

function showPlaceInfo(place){
    const placeInfo = document.querySelector(".box-place-info");
    placeInfo.innerHTML = "";

    // Create the article element
    const article = document.createElement("article");
    article.id = "place-info";

    // Group all infromation for better usage on css styling
    article.innerHTML = `
        <div class="place-header">
            <div class="place-header-left">
                <h2 id="place-name"></h2>
                <p id="place-city"></p>
            </div>

            <div class="place-header-right">
                <p id="place-category"></p>
                <button id="close-info" type="button"
                    aria-label="Close place information">
                    X
                </button>
            </div>
        </div>

        <div class="place-location-box">
            <h3>Location</h3>
            <p id="place-location"></p>
        </div>

        <div class="place-footer">
            <div class="place-notes-box">
                <h3>Notes</h3>
                <p id="place-notes"></p>
            </div>

            <div class="place-coordinates-box">
                <h3>Coordinates</h3>
                <p id="place-coordinates"></p>
            </div>
        </div>
    `;

    // Asign the values regarding object information
    article.querySelector("#place-name").textContent = place.name;
    article.querySelector("#place-city").textContent = place.city;
    article.querySelector("#place-category").textContent = place.type;
    article.querySelector("#place-location").textContent = place.location || "Location unavailable";
    article.querySelector("#place-notes").textContent = place.notes;
    article.querySelector("#place-coordinates").textContent = place.lat + ", " + place.lng;

    // Add an event to close the box information 
    article.querySelector("#close-info").addEventListener("click", function(){
        article.remove();
    });

    // Add the innerHTML to the article created
    placeInfo.appendChild(article);
}

// Adding the correct variables depending on the type of the place
places.forEach(place => {
    let marker;
    if(place.type === "Default Place" || place.type === "Saved Place"){
        marker = L.marker([place.lat, place.lng], {icon: savedIcon}).addTo(map);
    }else{
        marker = L.marker([place.lat, place.lng], {icon: secretIcon}).addTo(map);
    }

    marker.on('click', function(){
        showPlaceInfo(place);
    });

});


function surprisePlace(){
    let surprise = sessionStorage.getItem("surprisePlaceId");

    if(surprise){
        let chosenPlace = places.find(place => String(place.id) === surprise);

        sessionStorage.removeItem("surprisePlaceId");

        if(chosenPlace){
            map.setView([chosenPlace.lat, chosenPlace.lng], 13);
            showPlaceInfo(chosenPlace);

            return true;
        }
    }

    return false;
}

let surpriseActive = surprisePlace();
getLocation(!surpriseActive);