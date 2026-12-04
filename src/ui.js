const plantList = document.getElementById('plant-list')

function createElement(balise, text, className) {
    const element = document.createElement(balise);
    element.textContent = text;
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

    const image = document.createElement("img", "", 'w-full h-40 object-cover rounded-xl');
    image.src = plant.image || 'assets/plant.png';
    image.alt = plant.name;

    const title = createElement("h3", plant.name, "font-bold text-xl text-[#202A38]");
    const scientificName = createElement("p", plant.scientificName, "italic text-[#8792A1]");
    const details = createElement("p", `${plant.category} - ${plant.exposition}`, "");
    const price = createElement("p", `${plant.price} DH`, "font-bold", "");
    const quantity = createElement("p", `Stock : ${plant.quantity}`, "");

    card.append(image, title, scientificName, details, price, quantity);

    if (plant.quantity <= 5) {
        const badge = createElement("p", "Stock critique", "text-red-600 font-bold");
        card.append(badge);
    }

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