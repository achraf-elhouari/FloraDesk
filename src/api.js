export let errorFetch = "";

async function getData() {
    try {
        const response = await fetch('data/plants.json');
        if (!response.ok){
            throw new Error('Erreur : ' + response.status);
        }
        const data = await response.json();
        return data.plants;
    }
    catch (error){
        console.error('Erreur : ', error);
        errorFetch = "Impossible de charger les plantes.";
        return [];
    }
}

export async function getLocation(city){
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr`;

    const response = await fetch(url);
    if (!response.ok){
        throw new Error('Erreur : ' + response.status);
    }
    const data = await response.json();
    if (!data.results)
        throw new Error('Ville introuvable.');
    return data.results[0];
}

export async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;
    
    const response = await fetch(url);
    if (!response.ok)
        throw new Error('Erreur : ' + response.status);
    const data = await response.json();
    if (!data.current)
        throw new Error('Ville introuvable.');
    return data.current;
}

export const plants = await getData();
