const apiKey = "e8b995f7de5ca822d8a4399ae5fde747";

//récupération des inputs
const longitude = document.getElementById("lon");
const latitude = document.getElementById("lat");
//const boutonOk = document.getElementById("bouton");
const form = document.getElementById("form");
const ecran = document.querySelector(".ecran");

//récupération des données dès qu'on clique sur le bouton
form.addEventListener("submit", (valeur) => {
    valeur.preventDefault();

    //supprime les espaces des deux extrémités du input
    const valeurlon = longitude.value.trim;
    const valeurlat = latitude.value.trim;

    fetch("https://api.openweathermap.org/data/2.5/weather?lat=" + valeurlat + "&lon=" + valeurlon + "&appid=" + apiKey + "&lang=fr&units=metric")

        .then(response => {
            if (!response.ok) { throw new Error("Erreur HTTP: " + response.status); }
            return response.json();
        })
        .then(weather => {
            console.log(weather);
            const temperature = weather.main.temp;
            let tempArrondie = Math.round(temperature); //pour avoir la température en un nombre entier + arrondie

            const feelsJS = weather.main.feels_like;
            let feelsArrondie = Math.round(feelsJS);

            const description = weather.weather[0].description;
            const ville = weather.name;
            const pays = weather.sys.country;
            const icone = weather.weather[0].icon;
            const iconUrl = "https://openweathermap.org/img/wn/" + icone + "@2x.png";

            ecran.innerHTML =
                "<img src='" + iconUrl + "' alt='Icone_meteo'>" +
                "<p>" + ville + "<span> (" + pays + ")</span>" + "</p>" +
                "<p class='temp'><strong> " + tempArrondie + "</strong>" +
                "<span class='celcius'><sup>°</sup></span></p>" +
                "<p class='feels'>Ressentie: " + feelsArrondie + "<sup>°</sup></p>" + "<p>" +
                description + "</p>";
        })
        .catch(error => {
            console.error("Erreur lors de la récupération des données météo :", error);
            ecran.innerHTML = '<p style="color:red;">Erreur :' + error.message + '</p>';
        });
});





// moscou lat = 55.75, lon = 37.62
// cotonou lat = 6.36, lon = 2.40
// ("api.openweathermap.org/data/2.5/weather?lat=30&lon=50&APPID={apiKey});