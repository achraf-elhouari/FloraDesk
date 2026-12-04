import { plants, errorFetch, getLocation, getWeather } from "./api.js";
import { renderPlants, renderWeather } from "./ui.js";
import { getKpis, getFilteredPlants } from "./data.js";
import { formValidator } from "./validator.js";

const emptylist = document.getElementById('empty-list');
const plantList = document.getElementById('plant-list');
const plantform = document.getElementById('plant-form');
const nameInput = document.getElementById('name');
const scientificNameInput = document.getElementById('scientific-name');
const categorySelect = document.getElementById('category');
const expositionSelect = document.getElementById('exposition');
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price');
const imageInput = document.getElementById('image');
const dialog = document.getElementById('edit-dialog');
const editForm = document.getElementById('edit-form');
const cancelForm = document.getElementById('edit-cancel');
const searchInput = document.getElementById('search');
const categoryFilter = document.getElementById('category-filter');
const sortSelect = document.getElementById('sort');
const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const weatherText = document.getElementById('weather-result');
const resetButton = document.getElementById('reset-btn');
let modifyPlant = null;

console.log(plants);

weatherForm.addEventListener('submit', async function (event){
    event.preventDefault();
    try {
        const coordinates = await getLocation(cityInput.value.trim());
        const weather = await getWeather(coordinates.latitude, coordinates.longitude);
        renderWeather(coordinates.name, weather);
    }
    catch (error){
        weatherText.textContent = error.message;
    }
    
})


function resetPlantsGrid(){
    const filteredPlants = getFilteredPlants(plants, searchInput, categoryFilter, sortSelect);
    renderPlants(filteredPlants);
    getKpis(plants);

    if (filteredPlants.length <= 0){
        emptylist.textContent = 'Auncune plante trouvee.' || errorFetch;
        emptylist.classList.remove('hidden');
    }
    else {
        emptylist.textContent = '';
        emptylist.classList.add('hidden');
    }
}

searchInput.addEventListener('input', resetPlantsGrid);
categoryFilter.addEventListener('change', resetPlantsGrid);
sortSelect.addEventListener('change', resetPlantsGrid);
resetButton.addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = '';
    sortSelect.value = '';
    resetPlantsGrid();
});

plantform.addEventListener('submit', function (event){
    event.preventDefault();

    if (!formValidator('add'))
        return;

    const newPlant = {
        id: crypto.randomUUID(),
        name: nameInput.value.trim(),
        scientificName: scientificNameInput.value.trim(),
        category: categorySelect.value,
        exposition: expositionSelect.value,
        quantity: Number(quantityInput.value.trim()),
        price: Number(priceInput.value.trim()),
        image: imageInput.value.trim()
    }
    plants.push(newPlant);
    resetPlantsGrid();
    plantform.reset();
})

plantList.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    console.log(button);
    if (!button || button.dataset.action !== 'edit')
        return;
    modifyPlant = plants.find(plant => plant.id == button.dataset.id);
    document.getElementById('edit-name').value = modifyPlant.name;
    document.getElementById('edit-scientific-name').value = modifyPlant.scientificName;
    document.getElementById('edit-category').value = modifyPlant.category;
    document.getElementById('edit-exposition').value = modifyPlant.exposition;
    document.getElementById('edit-quantity').value = modifyPlant.quantity;
    document.getElementById('edit-price').value = modifyPlant.price;
    document.getElementById('edit-image').value = modifyPlant.image;

    dialog.showModal();
})

editForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!formValidator('edit'))
        return;
    let editedPlant = {
        id: modifyPlant.id,
        name:  document.getElementById('edit-name').value.trim(),
        scientificName: document.getElementById('edit-scientific-name').value.trim(),
        category: document.getElementById('edit-category').value,
        exposition: document.getElementById('edit-exposition').value,
        quantity: Number(document.getElementById('edit-quantity').value.trim()),
        price: Number(document.getElementById('edit-price').value.trim()),
        image: document.getElementById('edit-image').value.trim()
    }
    plants.splice(plants.indexOf(modifyPlant), 1, editedPlant);
    resetPlantsGrid();
    editForm.reset();
    console.log(plants);

    dialog.close();
})

cancelForm.addEventListener('click', ()=>{
    editForm.reset();
    dialog.close();
})

plantList.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    console.log(button);
    if (!button || button.dataset.action !== 'delete')
        return;
    if (!confirm('Voulez vous vraiment supprimer cette plante ?'))
        return;
    let index = plants.findIndex(plant => plant.id == button.dataset.id);
    plants.splice(index, 1);
    console.log(plants)
    resetPlantsGrid();
});

resetPlantsGrid();
