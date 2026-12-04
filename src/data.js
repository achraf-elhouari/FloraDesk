const kpiReference = document.getElementById('kpi-reference');
const kpiQuantity = document.getElementById('kpi-quantity');
const kpiValue = document.getElementById('kpi-value');

export function getKpis(plants){
    kpiReference.textContent = plants.filter(plant => plant.quantity > 0).length;
    kpiQuantity.textContent = plants.reduce((sum, plant) => sum + Number(plant.quantity), 0);
    kpiValue.textContent = `${plants.reduce((sum, plant) => sum + (Number(plant.price) * Number(plant.quantity)), 0)} DH`;  
}

function filterByCategory(array, category){
    if (category.value !== '')
        array = array.filter(element => element.category === category.value);
    return array;
}

function sortList(array, sort){
    if (sort.value === 'name-asc')
        array.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort.value === 'name-desc')
        array.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort.value === 'price-asc')
        array.sort((a, b) => a.price - b.price);
    else if (sort.value === 'price-desc')
        array.sort((a, b) => b.price - a.price);
    else if (sort.value === 'quantity-asc')
        array.sort((a, b) => a.quantity - b.quantity);
    else if (sort.value === 'quantity-desc')
        array.sort((a, b) => b.quantity - a.quantity);
    return array;
}

export function getFilteredPlants(plants, search, category, sort){
    const text = search.value.trim().toLowerCase();

    let result = plants.filter(plant => (plant.name.toLowerCase().includes(text) || plant.scientificName.toLowerCase().includes(text)));
    result = filterByCategory(result, category);
    result = sortList(result, sort);

    return result;
}

