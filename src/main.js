import { plants, errorFetch } from "./api.js";
import { renderPlants } from "./ui.js";
import { getKpis } from "./data.js";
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

console.log(plants);
if (errorFetch){
    emptylist.textContent = errorFetch;
    emptylist.classList.remove('hidden');
}

plantform.addEventListener('submit', function (event){
    event.preventDefault();

    if (formValidator())
        return;
    
})

renderPlants(plants);
getKpis(plants);