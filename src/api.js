async function fetchCovidData(){
    try {
        let res = await fetch("https://disease.sh/v3/covid-19/countries");
        if(!res.ok) throw new Error("api failed");
        let data = await res.json();
        return data.map(function(item){
            return {
                country: item.country,
                lat: item.countryInfo.lat,
                long: item.countryInfo.long,
                cases: item.cases
            };
        });
    } catch(e){
        console.log("using fallback data because api failed");
        return FALLBACK_DATA;
    }
}
