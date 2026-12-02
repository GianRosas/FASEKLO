// Array of objects for default places
const defaultPlaces = [
    {
        id: 1,
        name: "Myra Canyon",
        city: "Kelowna",
        location: "Kettle Valley Rail Trail, East Central Okanagan Electoral Area, Regional District of Central Okanagan, British Columbia, Canada",
        lat: 49.801944,
        lng: -119.312500,
        notes: "Myra Canyon trailway",
        image: "images/myra.jpg",
        type: "Default Place"
    },
    {
        id: 2,
        name: "Knox Mountain",
        city: "Kelowna",
        location: "Apex Trail, Kelowna, Westbank First Nation #9, Regional District of Central Okanagan, British Columbia, V1Y 7V5, Canada",
        lat: 49.905357,
        lng: -119.490250,
        notes: "Knox Mountain Lookout",
        image: "images/knox.jpeg",
        type: "Default Place"
    },
    {
        id: 3,
        name: "Lakestone Park",
        city: "Lake Country",
        location: "Lakestone Drive, Lake Country, Regional District of Central Okanagan, British Columbia, V4V 1N3, Canada",
        lat: 50.015660,
        lng: -119.441349,
        notes: "Lakestone Waterside Park",
        image: "images/lakestone.jpg",
        type: "Default Place"
    }
];

// Array with localstorage elements
let places;

// Check if the localStorage has saved places if not initialize the dault into the localstorage 
if (localStorage.getItem("places") === null){
    localStorage.setItem("places", JSON.stringify(defaultPlaces));
    places = defaultPlaces;
}else{
    places = JSON.parse(localStorage.getItem("places"));
}
