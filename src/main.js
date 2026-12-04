import { plants, errorFetch } from "./api.js";
import { renderPlants } from "./ui.js";

const emptylist = document.getElementById('empty-list');

console.log(plants);

if (errorFetch){
    emptylist.textContent = errorFetch;
    emptylist.classList.remove('hidden');
}
else {
    emptylist.textContent = '';
    emptylist.classList.remove('hidden');
}

renderPlants(plants);