function initMap(){
    let map = L.map("map").setView([20, 0], 2);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "map data openstreetmap"
    }).addTo(map);

    return map;
}

function addHeatCircles(map, data){
    let maxCases = 0;
    for(let item of data){
        if(item.cases > maxCases) maxCases = item.cases;
    }

    for(let item of data){
        let radius = 50000 + (item.cases / maxCases) * 1500000;
        let opacity = 0.1 + (item.cases / maxCases) * 0.5;

        L.circle([item.lat, item.long], {
            color: "#b71c1c",
            fillColor: "#e53935",
            fillOpacity: opacity,
            radius: radius
        }).bindPopup(item.country + ": " + item.cases.toLocaleString() + " cases").addTo(map);
    }
}
