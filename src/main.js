import { plants, errorFetch } from "./api.js";
import { renderPlants } from "./ui.js";
import { getKpis } from "./data.js";

const emptylist = document.getElementById('empty-list');

console.log(plants);

if (errorFetch){
    emptylist.textContent = errorFetch;
    emptylist.classList.remove('hidden');
}

renderPlants(plants);
getKpis(plants)