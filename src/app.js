document.addEventListener("DOMContentLoaded", async function(){
    let map = initMap();

    document.getElementById("loading").style.display = "block";

    let data = await fetchCovidData();
    addHeatCircles(map, data);

    document.getElementById("loading").style.display = "none";
});
