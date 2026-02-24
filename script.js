const date = new Date();
const today = +String(date.getFullYear()).split("").slice(2).join("");

// ===============
// DOM
// ===============
const numberResult = document.querySelector("h1");
const nameResult = document.querySelector(".name-result");
const monthResult = document.querySelector(".month-result");
const yearResult = document.querySelector(".year-result");
const cvcResult = document.querySelector(".cvc-result");

// FORM
const form = document.querySelector("form");
const nameInput = document.querySelector("#name");
const numberInput = document.querySelector("#card-number");
const monthInput = document.querySelector("#month");
const yearInput = document.querySelector("#year");
const cvcInput = document.querySelector("#cvc");

const inputFields = document.querySelectorAll("input");
const numberFields = document.querySelectorAll("input[type='number']");

const successBox = document.querySelector(".success-box");
const continueBtn = document.querySelector(".success-btn");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    inputFields.forEach((input) => {
        if (!validateForm(input)) {
            isValid = false;
        }
    });

    if (isValid) {
        document.activeElement.blur();

        showSuccess();
    }
});

numberInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/[^a-zA-Z0-9]/g, "").replaceAll(" ", "");

    let formatted = value.match(/.{1,4}/g)?.join(" ") || "";
    e.target.value = formatted;

    numberResult.textContent = formatted;

    if (!e.target.value) {
        numberResult.textContent = "0000 0000 0000 0000";
    }
});

nameInput.addEventListener("input", () => {
    nameResult.textContent = nameInput.value.toUpperCase();
});

monthInput.addEventListener("input", () => {
    if (monthInput.value.length >= 2) {
        monthInput.value = monthInput.value.slice(0, 2);
    }

    monthResult.textContent = monthInput.value.padStart(2, "0");
});

yearInput.addEventListener("input", () => {
    if (yearInput.value.length >= 2) {
        yearInput.value = yearInput.value.slice(0, 2);
    }

    yearResult.textContent = yearInput.value.padStart(2, "0");
});

cvcInput.addEventListener("input", () => {
    if (cvcInput.value.length >= 3) {
        cvcInput.value = cvcInput.value.slice(0, 3);
    }

    cvcResult.textContent = cvcInput.value;
});

function validateForm(input) {
    if (!input.value) {
        displayError(input, "Can't be blank");

        return false;
    }

    if (input.id === "name" && input.value && input.value.length < 3) {
        displayError(input, "Minimum 3 characters");

        return false;
    }

    if (
        input.id === "card-number" &&
        input.value &&
        !/^\d+$/.test(input.value.split(" ").join(""))
    ) {
        displayError(input, "Frong format, numbers only");

        return false;
    }

    if (input.id === "card-number" && input.value && +input.value.length < 19) {
        displayError(input, "Card has 16 numbers");

        return false;
    }

    if (
        (input.id === "month" &&
            input.value &&
            (+input.value < 1 || +input.value > 12)) ||
        (input.id === "year" &&
            input.value &&
            (+input.value < today || +input.value > today + 10))
    ) {
        displayError(input, "Enter a valid date");

        return false;
    }

    if (input.id === "cvc" && input.value && input.value.length < 3) {
        return false;
    }

    clearError();

    return true;
}

function displayError(input, errorMsg) {
    input.classList.add("error");

    if (input.id === "month") {
        const i = input.nextElementSibling;
        const sibling = i.nextElementSibling;
        sibling.classList.add("error-msg");
        sibling.textContent = errorMsg;

        return;
    }

    const sibling = input.nextElementSibling;
    sibling.classList.add("error-msg");
    sibling.textContent = errorMsg;
}

function clearError() {
    if (nameInput.value.length > 2) {
        nameInput.classList.remove("error");

        const sibling = nameInput.nextElementSibling;
        sibling.classList.remove("error-msg");
        sibling.textContent = "";
    }

    if (numberInput.value.length === 19) {
        numberInput.classList.remove("error");

        const sibling = numberInput.nextElementSibling;
        sibling.classList.remove("error-msg");
        sibling.textContent = "";
    }

    if (+monthInput.value > 0 && +monthInput.value < 13) {
        monthInput.classList.remove("error");

        const pError = monthInput.nextElementSibling;
        pError.classList.remove("error-msg");
        pError.textContent = "";
    }

    if (+yearInput.value >= today && +yearInput.value <= today + 10) {
        yearInput.classList.remove("error");

        const pError = yearInput.nextElementSibling;
        pError.classList.remove("error-msg");
        pError.textContent = "";
    }

    if (cvcInput.value.length === 3) {
        cvcInput.classList.remove("error");

        const sibling = cvcInput.nextElementSibling;
        sibling.classList.remove("error-msg");
        sibling.textContent = "";
    }
}

function showSuccess() {
    form.reset();

    form.classList.add("hide-box");
    successBox.classList.add("display-box");
}

continueBtn.addEventListener("click", () => {
    form.classList.remove("hide-box");
    successBox.classList.remove("display-box");

    nameResult.textContent = "JANE APPLESEED";
    numberResult.textContent = "0000 0000 0000 0000";
    monthResult.textContent = "00";
    yearResult.textContent = "00";
    cvcResult.textContent = "000";
});

inputFields.forEach((input) => {
    input.addEventListener("blur", () => {
        validateForm(input);
    });
});

numberFields.forEach((input) => {
    input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "");

        validateForm(input);
    });
});