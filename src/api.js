async function getData() {
    try {
        const response = await fetch('../data/plants.json');
        if (!response.ok){
            throw new Error('Erreur: ' + response.status);
        }
        const data = await response.json();
        return data.plants;
    }
    catch (error){
        console.error('Erreur ', error);
    }
}

const data = await getData();
export const plants = [...data];