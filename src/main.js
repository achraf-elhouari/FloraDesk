import { plants, errorFetch } from "./api.js";
import { renderPlants } from "./ui.js";
import { getKpis } from "./data.js";
import { formValidator } from "./validator.js";
import { getFilteredPlants } from "./data.js";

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
let modifyPlant = null;

console.log(plants);
if (errorFetch){
    emptylist.textContent = errorFetch;
    emptylist.classList.remove('hidden');
}

function resetPlantsGrid(){
    const filteredPlants = getFilteredPlants(plants, searchInput, categoryFilter, sortSelect);
    renderPlants(filteredPlants);
    getKpis(plants);

    if (filteredPlants.length <= 0){
        emptylist.textContent = 'Auncune plante trouvee.';
        emptylist.classList.remove('hidden');
    }
    else {
        emptylist.textContent = '';
        emptylist.classList.add('hidden');
    }
}

searchInput.addEventListener('input', resetPlantsGrid);
categoryFilter.addEventListener('click', resetPlantsGrid);
sortSelect.addEventListener('click', resetPlantsGrid);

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

function reAssignIds(plants){
    for (const plant of plants) {
        plant.id = crypto.randomUUID();
    }
}

plantList.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    console.log(button);
    if (!button || button.dataset.action !== 'delete')
        return;
    if (!confirm('Voulez vous vraiment supprimer cette plante ?'))
        return;
    let index = plants.findIndex(plant => plant.id == button.dataset.id);
    plants.splice(index, 1);
    reAssignIds(plants);
    console.log(plants)
    resetPlantsGrid();
});

resetPlantsGrid();
