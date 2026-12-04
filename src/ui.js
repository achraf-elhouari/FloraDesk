const plantList = document.getElementById('plant-list')

function createElement(balise, text, className) {
    const element = document.createElement(balise);
    if (text)
        element.textContent = text;
    if (className)
        element.className = className;
    return element;
}

function createButton(text, dataAction, dataId, className){
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.dataset.action = dataAction;
    button.dataset.id = dataId;
    button.className = className;

    return button;
}

function createPlantCard(plant) {
    const card = createElement("article", "", "bg-white p-3 rounded-xl flex flex-col gap-2");

    const image = createElement("img", "", "w-full h-full object-cover rounded-xl");
    image.src = plant.image || 'assets/plant.png';
    image.alt = plant.name;

    const title = createElement("h3", plant.name, "font-bold text-xl text-[#202A38]");
    const scientificName = createElement("p", plant.scientificName, "italic text-[#8792A1]");
    const details = createElement("p", `${plant.category} - ${plant.exposition}`, "");
    const price = createElement("p", `${plant.price} DH`, "font-bold", "");
    const quantity = createElement("p", `Stock : ${plant.quantity}`, "");

    card.append(image, title, scientificName, details, price, quantity);

    if (plant.quantity > 5)
        card.append(createElement("p", "En stock", "text-green-600 font-bold"));
    else
        card.append(createElement("p", "Stock critique", "text-red-600 font-bold"));

    if (plant.quantity === 0)
        card.append(createElement("p", "Rupture de stock", "bg-red-600 text-white font-bold rounded-xl p-3 text-center"));

    const actions = createElement("div", "", "flex gap-2 mt-auto");
    const editButton = createButton("Modifier", "edit", plant.id, "border-2 border-[#8792A1] rounded-xl h-10 px-4");
    const deleteButton = createButton("Supprimer", "delete", plant.id, "bg-[#252F3E] text-white rounded-xl h-10 px-4");

    actions.append(editButton, deleteButton);
    card.append(actions);

    return card;
}

export function renderPlants(plants){
    const cards = plants.map(createPlantCard)
    plantList.replaceChildren(...cards);
}

function createWeatherBox(key, value){
    const box = createElement("div", "", "bg-white text-green-900 rounded-xl p-3");
    box.append(createElement("p", key), createElement("p", value, "font-bold text-2xl"));
    return box;
}

export function renderWeather(city, weather){
    let advice = 'Conditions normales : suivre l’arrosage habituel.';
    if (weather.precipitation > 0)
        advice = 'Pluie : réduire l’arrosage extérieur.';
    else if (weather.temperature_2m >= 30)
        advice = 'Forte chaleur : surveiller l’hydratation.';

    const title = createElement("h3", city, "font-bold text-xl md:col-span-3");
    const temperature = createWeatherBox("Température", `${weather.temperature_2m} °C`);
    const wind = createWeatherBox("Vent", `${weather.wind_speed_10m} km/h`);
    const rain = createWeatherBox("Précipitations", `${weather.precipitation} mm`);
    const tip = createElement("p", advice, "bg-yellow-100 text-yellow-900 rounded-xl p-3 md:col-span-3");

    const grid = createElement("div", "", "grid grid-cols-1 md:grid-cols-3 gap-3");
    grid.append(title, temperature, wind, rain, tip);
    document.getElementById('weather-result').replaceChildren(grid);

}