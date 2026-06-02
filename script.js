const formulaire = document.getElementById("formulaire");
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const domaine = document.getElementById("domaine");
const radios = document.getElementsByName("rythme");
const passions = document.querySelectorAll(".passion");
const presentation = document.getElementById("presentation");

const compteur = document.getElementById("compteur");
const compteurPassions = document.getElementById("compteurPassions");
const profilContainer = document.getElementById("profilContainer");


// -------------------------
// UTILITAIRES
// -------------------------
function showError(input, message) {
    //Je récupère l’élément HTML qui contient directement l'input.
    const parent = input.parentElement;
    //Dans le parent du champ input, je cherche l’élément qui a la classe error-message.
    const small = parent.querySelector(".error-message");
    
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    small.textContent = message;
}

function showSuccess(input) {
    const parent = input.parentElement;
    const small = parent.querySelector(".error-message");

    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    small.textContent = "";
}

// -------------------------
// VALIDATION NOM
// -------------------------
function validateNom() {
    const value = nom.value.trim();

    if (value.length < 3) {
        showError(nom, "Le nom doit contenir au moins 3 caractères");
        return false;
    }

    showSuccess(nom);
    return true;
}

// -------------------------
// EMAIL
// -------------------------
function validateEmail() {
    const value = email.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(value)) {
        showError(email, "Email invalide");
        return false;
    }

    showSuccess(email);
    return true;
}

// -------------------------
// DOMAINE
// -------------------------
function validateDomaine() {
    if (domaine.value === "") {
        showError(domaine, "Veuillez sélectionner un domaine");
        return false;
    }

    showSuccess(domaine);
    return true;
}

// -------------------------
// RADIO
// -------------------------
function validateRadio() {
    let checked = false;

    radios.forEach(radio => {
        //si un radio est coché → radio.checked === true
        if (radio.checked) checked = true;
    });

    //Remonte dans le DOM jusqu’au bloc global du champ
    const container = radios[0].closest(".mb-4");
    const error = container.querySelector(".error-message");

    if (!checked) {
        //container.classList.add("is-invalid");
        //container.classList.remove("is-valid");
        error.textContent = "Veuillez choisir un rythme";
        return false;
    }

    //container.classList.add("is-valid");
    //container.classList.remove("is-invalid");
    error.textContent = "";
    return true;
}

// -------------------------
// CHECKBOX (min 2)
// -------------------------
function validatePassions() {
    let count = 0;

    passions.forEach(p => {
        if (p.checked) count++;
    });

    compteurPassions.textContent = count;

    const container = passions[0].closest(".mb-4");
    const error = container.querySelector(".error-message");

    if (count < 2) {
        //container.classList.add("is-invalid");
        //container.classList.remove("is-valid");
        error.textContent = "Choisissez au moins 2 passions";
        return false;
    }

    //container.classList.add("is-valid");
    //container.classList.remove("is-invalid");
    error.textContent = "";
    return true;
}
// -------------------------
// TEXTAREA
// -------------------------
function validatePresentation() {
    const value = presentation.value.trim();

    if (value.length < 25 || value.length > 255) {
        showError(presentation, "Entre 25 et 255 caractères requis");
        return false;
    }

    showSuccess(presentation);
    return true;
}

// -------------------------
// COMPTEUR TEXTAREA
// -------------------------
presentation.addEventListener("input", () => {

    compteur.textContent =`${255 - presentation.value.length} caractères restants`;

});

//passions.forEach(passion => {

    //On écoute l'événement change sur une case à cocher.
   // passion.addEventListener("change", () => {

        //Cette instruction recherche tous les éléments ayant la classe .passion et qui sont cochés (:checked)
        //let total = document.querySelectorAll(".passion:checked").length;

        //compteurPassions.textContent = total;

    //});

//});

// -------------------------
// LIVE VALIDATION(On ne veux pas attendre le bouton submit pour vérifier le formulaire. On vérifie chaque champ dès que l’utilisateur agit dessus. On veut améliorer l’expérience utilisateur en validant les champs progressivement pour éviter les erreurs à la fin.”)
// blur = quand l’utilisateur quitte le champ, on valide quand il a “fini” le champ
// change se déclenche quand l’utilisateur choisit une option
// -------------------------
nom.addEventListener("blur", validateNom);
email.addEventListener("blur", validateEmail);
domaine.addEventListener("change", validateDomaine);
presentation.addEventListener("blur", validatePresentation);

radios.forEach(r => {
    r.addEventListener("change", validateRadio);
});

passions.forEach(p => {
    p.addEventListener("change", validatePassions);
});


formulaire.addEventListener("submit", (event) => {

    //On capture l’événement de soumission du formulaire.
    //Par défaut, un formulaire HTML envoie les données au serveur puis recharge la page et tu perds toutes les données JS.
    //“tu gère tout toi-même en JavaScript.”
    event.preventDefault();

    const isNom = validateNom();
    const isEmail = validateEmail();
    const isDomaine = validateDomaine();
    const isRadio = validateRadio();
    const isPassions = validatePassions();
    const isPresentation = validatePresentation();

    if (isNom && isEmail && isDomaine && isRadio && isPassions && isPresentation) {
        afficherProfil();
        formulaire.reset();
        //Sélectionne tous les éléments qui ont la classe is-valid OU is-invalid.
        document.querySelectorAll(".is-valid, .is-invalid").forEach(el => {
            el.classList.remove("is-valid", "is-invalid");
        });
        compteurPassions.textContent = 0;
        compteur.textContent = "255 caractères restants";
    }

});

function afficherProfil() {

    const nomValue = nom.value.trim();
    const emailValue = email.value.trim();
    const domaineValue = domaine.value;

    const rythmeValue = document.querySelector('input[name="rythme"]:checked').value;

    const passionsChoisies = [];

    passions.forEach(passion => {

        if (passion.checked) {

            passionsChoisies.push(
                passion.nextElementSibling.textContent.trim()
            );

        }

    });

    const presentationValue = presentation.value.trim();

    profilContainer.innerHTML = `
        <div class="profil-card">

            <h3>Profil créé avec succès</h3>

            <div class="profil-item">
                <strong>Nom :</strong> ${nomValue}
            </div>

            <div class="profil-item">
                <strong>Email :</strong> ${emailValue}
            </div>

            <div class="profil-item">
                <strong>Domaine :</strong> ${domaineValue}
            </div>

            <div class="profil-item">
                <strong>Rythme :</strong> ${rythmeValue}
            </div>

            <div class="profil-item">
                <strong>Passions :</strong><br>

                ${passionsChoisies.map(p =>
                    `<span class="badge-passion">${p}</span>`
                ).join("")}
            </div>

            <div class="profil-item">
                <strong>Présentation :</strong><br>
                ${presentationValue}
            </div>

        </div>
    `;
}

