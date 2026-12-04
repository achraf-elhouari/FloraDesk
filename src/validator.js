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

export function formValidator(param){
    let text = '';
    if (param == 'edit')
        text = 'edit-';
    const nameInput = formRegex(text + 'name', /^[A-Za-zÀ-ÿ -]{2,50}$/, 'Nom invalide : 2 à 50 lettres.');
    const scientificNameInput = formRegex(text + 'scientific-name', /^[A-Za-zÀ-ÿ -]{2,50}$/, 'Nom scientific invalide : 2 à 50 lettres.');
    const categorySelect = formRegex(text + 'category', /\S/, "Choisissez une catégorie.");
    const expositionSelect = formRegex(text + 'exposition', /.+/, "Choisissez une exposition.");
    const quantityInput = formRegex(text + 'quantity', /^\d+$/, "Quantité invalide.");
    const priceInput = formRegex(text + 'price', /^\d+(\.\d+)?$/, "Prix invalide.");
    const imageInput = formRegex(text + 'image', /^(https?:\/\/.+)?$/, 'URL invalide.');

    return nameInput && scientificNameInput && categorySelect && expositionSelect && quantityInput && priceInput && imageInput;
}