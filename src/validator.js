function formRegex(id, regex, errorMessage){
    const value = document.getElementById(id).value.trim();
    const error = document.getElementById(`${id}-error`);

    if (regex.test(value)){
        error.textContent = '';
        return true;
    }
    error.textContent = errorMessage;
    return false;
}

export function formValidator(){
    const nameInput = formRegex('name', /^[A-Za-zÀ-ÿ -]{2,50}$/, 'Nom invalide : 2 à 50 lettres.');
    const scientificNameInput = formRegex('scientific-name', /^[A-Za-zÀ-ÿ -]{2,50}$/, 'Nom scientific invalide : 2 à 50 lettres.');
    const categorySelect = formRegex('category', /\S/, "Choisissez une catégorie.");
    const expositionSelect = formRegex('exposition', /.+/, "Choisissez une exposition.");
    const quantityInput = formRegex('quantity', /^\d+$/, "Quantité invalide.");
    const priceInput = formRegex('price', /^\d+(\.\d+)?$/, "Prix invalide.");
    const imageInput = formRegex('image', /^(https?:\/\/.+)?$/, 'URL invalide.');

    return nameInput && scientificNameInput && categorySelect && expositionSelect && quantityInput && priceInput && imageInput;
}