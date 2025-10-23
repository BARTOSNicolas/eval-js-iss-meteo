// Bonus ajouter le Niveau du Zoom
let latitude = 43.6045;
let longitude = 1.4442;

// Leaflet Mise en place
let map = L.map('map').setView([latitude, longitude], 7);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Mettre l'icon de l'iss
const issIcon = L.icon({
    iconUrl: '/iss.png',
    iconSize:     [64, 64], // size of the icon
    iconAnchor:   [32, 32], // point of the icon which will correspond to marker's location
});
// Ajouter le marker à la map
let issMarker = L.marker([latitude, longitude], {icon: issIcon}).addTo(map);
issMarker.setZIndexOffset(1000);

// fonction pour avoir l'emplacement de l'iss ("http://api.open-notify.org/iss-now.json)"
async function getISSLocation() {
    try {
        const response = await fetch("http://api.open-notify.org/iss-now.json");
        const data = await response.json();
        latitude = data.iss_position.latitude
        longitude = data.iss_position.longitude
        console.log(latitude, longitude);
        map.setView([latitude, longitude]); // Mise a jour de la map (pas demander mais utile
        issMarker.setLatLng([latitude, longitude]); // Mise a jour de la position du marker
    } catch (error) {
        console.error(error);
    }
}

function startUpdateISSLocation() {
    const intervalId = setInterval(getISSLocation, 1000);
}
// Mon Bonus perso
const boomIcon = L.icon({
    iconUrl: '/boom.png',
    zIndexOffset: -1,
    iconSize:     [128, 128], // size of the icon
    iconAnchor:   [64, 64], // point of the icon which will correspond to marker's location
});
const boomBtn = document.getElementById("boom");

boomBtn.addEventListener("click", () => {
    let boom = L.marker([latitude, longitude], {icon: boomIcon}).addTo(map);
    boom._icon.classList.add("boom-anim");
    setTimeout(() => {
        boom.remove();
    }, 3000)
})


startUpdateISSLocation()