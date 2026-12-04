const kpiReference = document.getElementById('kpi-reference');
const kpiQuantity = document.getElementById('kpi-quantity');
const kpiValue = document.getElementById('kpi-value');

export function getKpis(plants){
    kpiReference.textContent = plants.filter(plant => plant.quantity > 0).length;
    kpiQuantity.textContent = plants.reduce((sum, plant) => sum + Number(plant.quantity), 0);
    kpiValue.textContent = `${plants.reduce((sum, plant) => sum + (Number(plant.price) * Number(plant.quantity)), 0)} DH`;
}