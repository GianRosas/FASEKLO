function surpriseMe(){
    if(places.length > 0){
        let rand = Math.floor(Math.random() * places.length);
        let place = places[rand];

        sessionStorage.setItem("surprisePlaceId", place.id);
        window.location.href = "map.html";

    }else{
        console.log("No places save yet.")
    }
}

document.querySelector("#surprise-me").addEventListener("click", function(event){
    event.preventDefault();
    surpriseMe();
});