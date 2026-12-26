
const category = document.getElementById("category");
const value = document.getElementById("value");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

const units = {
    length: ["m", "km", "cm"],
    mass: ["kg", "g", "mg"],
    temperature: ["C", "F", "K"]
};

// Remplir les unités selon la catégorie
function updateUnits() {
    const selectedCategory = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[selectedCategory].forEach(function (unit) {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    });

    toUnit.selectedIndex = 1;
    result.textContent = "---";
    errorMessage.textContent = "";
}

category.addEventListener("change", updateUnits);

// Conversion de longueur
function convertLength(number, from, to) {
    const factors = {
        m: 1,
        km: 1000,
        cm: 0.01
    };

    return number * factors[from] / factors[to];
}

// Conversion de masse
function convertMass(number, from, to) {
    const factors = {
        kg: 1000,
        g: 1,
        mg: 0.001
    };

    return number * factors[from] / factors[to];
}

// Conversion de température
function convertTemperature(number, from, to) {
    let celsius;

    if (from === "C") {
        celsius = number;
    } else if (from === "F") {
        celsius = (number - 32) * 5 / 9;
    } else {
        celsius = number - 273.15;
    }

    if (to === "C") return celsius;
    if (to === "F") return celsius * 9 / 5 + 32;
    return celsius + 273.15;
}

// Effectuer la conversion
function convert() {
    const number = Number(value.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (value.value.trim() === "" || !Number.isFinite(number)) {
        errorMessage.textContent = "Veuillez saisir un nombre valide.";
        result.textContent = "---";
        return;
    }

    if (category.value === "temperature" && to === "K" &&
        convertTemperature(number, from, to) < 0) {
        errorMessage.textContent = "Cette température est inférieure au zéro absolu.";
        result.textContent = "---";
        return;
    }

    let answer;

    if (category.value === "length") {
        answer = convertLength(number, from, to);
    } else if (category.value === "mass") {
        answer = convertMass(number, from, to);
    } else {
        answer = convertTemperature(number, from, to);
    }

    result.textContent = Number(answer.toFixed(4)) + " " + to;
    errorMessage.textContent = "";
}

document.getElementById("convertBtn").addEventListener("click", convert);

// Inverser les unités
document.getElementById("swapBtn").addEventListener("click", function () {
    const temporary = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporary;

    if (value.value.trim() !== "") {
        convert();
    }
});

updateUnits();
