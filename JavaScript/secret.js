// Initiate our variables
let lat = null;
let lng = null;
let locationAddress= null;

async function getCity(lat, lng){
    try{
        let urlfetch = `https://nominatim.openstreetmap.org/reverse?lat=LATITUDE&lon=LONGITUDE&format=jsonv2&addressdetails=1`;
        urlfetch = urlfetch.replace("LATITUDE", lat).replace("LONGITUDE", lng);
        
        let response =  await fetch(urlfetch);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        let result = await response.json();

        if (result.address){ // Check if the porperty exist
            if (result.address.city){ // If city is exist
                return { city: result.address.city, location: result.display_name};
            } else if (result.address.town){ // If town is exist
                return { city: result.address.town, location: result.display_name};
            } else if (result.address.village){ // If village is exist
                return { city: result.address.village, location: result.display_name};
            } else if (result.address.municipality){ // If municipality is exist
                return { city: result.address.municipality, location: result.display_name};
            } else if (result.address.hamlet){ // If hamlet is exist
                return { city: result.address.hamlet, location: result.display_name};
            } else { // if nothing is found, return 
                return { city: null, location: result.display_name};
            }
        } else{
            return { city: null, location: result.display_name};
        }
        
    } catch (error) {
        console.error('Error fetching City:', error);
        return { city: null, location: null };
    }
}

// Get the actual div to change info
const locationStatus = document.querySelector(".location-status");
const placeForm = document.querySelector("#place-form");

// Disabled button when the coordinates are not there
const createButton = document.querySelector("#create-spot");
createButton.disabled = true;

// Get the user current position
function getLocation() {
    if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
        async (position) => {

            // Initiate the coords values
            lat = position.coords.latitude;
            lng = position.coords.longitude; 
            
            // console.log(lat);
            // console.log(lng);

            // Show location results
            locationStatus.querySelector("#location-message").textContent = "Location detected";
            locationStatus.querySelector("#location-coords").textContent = "Latitude: " + lat.toFixed(6) + "    |    Longitude: " + lng.toFixed(6);
            
            let address = await getCity(lat,lng);

            let city = address.city;
            if (city){
                placeForm.querySelector("#place-city").value = city;
            }else{
                placeForm.querySelector("#place-city").placeholder = "Please enter your city";
            }
            
            locationAddress = address.location;
            
            // Enable button
            createButton.disabled = false;
            console.log(createButton.disabled); 
        },
        (error) => { // When coords cannot be found or locate
            locationStatus.querySelector("#location-message").textContent = "Unable to detect your location";
            locationStatus.querySelector("#location-coords").textContent = "Please check your location settings";
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0});
    } else{ // When the browser does not support the geolocation option
        locationStatus.querySelector("#location-message").textContent = "Your browser does not support geolocation";
    }
}

// Calling the function
getLocation();


placeForm.addEventListener("submit", function(event){
    event.preventDefault();
    let newPlace = {
        id: Date.now(),
        name: placeForm.querySelector("#place-name").value.trim(),
        city: placeForm.querySelector("#place-city").value.trim(),
        location: locationAddress,
        lat: lat,
        lng: lng,
        notes: placeForm.querySelector("#place-notes").value.trim(),
        image: "images/secretspot.jpg",
        type: placeForm.querySelector("#place-type").value
    }
    
    //console.log(newPlace);

    // Add as last element to the object in the local storage
    places.push(newPlace);
    localStorage.setItem("places", JSON.stringify(places));

    // Relocate the user to MyMap page
    window.location.href = "map.html";
});

