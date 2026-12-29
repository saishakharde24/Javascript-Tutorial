let searchItems = ["Audi", "BMW", "Honda", "Tata", "Toyota"];

function displaySearchArray() {
    let output = document.getElementById("searchArray");

    output.innerHTML = "";

    searchItems.forEach(function(item) {
        output.innerHTML += `<span class="array-item">${item}</span>`;
    });
}

function searchArray() {
    let value = document.getElementById("searchInput").value.trim();
    let message = document.getElementById("searchMessage");

    let found = searchItems.find(function(item) {
        return item.toLowerCase() === value.toLowerCase();
    });

    if (found) {
        message.textContent = "Found: " + found;
        displaySearchArray();

        let items = document.querySelectorAll("#searchArray .array-item");

        items.forEach(function(item) {
            if (item.textContent.toLowerCase() === value.toLowerCase()) {
                item.classList.add("highlight");
            }
        });
    } else {
        message.textContent = "Not Found";
        displaySearchArray();
    }
}

let numbers = [];

function displayNumbers() {
    document.getElementById("originalArray").innerHTML =
        numbers.map(num => `<span class="array-item">${num}</span>`).join("");
}

function addNumber() {
    let input = document.getElementById("numberInput");
    let message = document.getElementById("numberMessage");
    let value = input.value;

    if (value === "" || !Number.isInteger(Number(value))) {
        message.textContent = "Please enter a valid whole number.";
        return;
    }

    numbers.push(Number(value));

    message.textContent = "";
    input.value = "";

    displayNumbers();
}

function showEven() {
    let evenNumbers = numbers.filter(function(num) {
        return num % 2 === 0;
    });

    document.getElementById("evenArray").innerHTML =
        evenNumbers.map(num => `<span class="array-item">${num}</span>`).join("");
}

function showOdd() {
    let oddNumbers = numbers.filter(function(num) {
        return num % 2 !== 0;
    });

    document.getElementById("oddArray").innerHTML =
        oddNumbers.map(num => `<span class="array-item">${num}</span>`).join("");
}

function clearNumbers() {
    numbers = [];

    document.getElementById("numberInput").value = "";
    document.getElementById("numberMessage").textContent = "";
    document.getElementById("originalArray").innerHTML = "";
    document.getElementById("evenArray").innerHTML = "";
    document.getElementById("oddArray").innerHTML = "";
}

let names = [];

function displayNames() {
    document.getElementById("nameList").innerHTML =
        names.map(name => `<span>${name}</span>`).join("");
}

function addName() {
    let input = document.getElementById("nameInput");
    let value = input.value.trim();

    if (value === "") {
        document.getElementById("nameMessage").textContent = "Please enter a name.";
        return;
    }

    names.push(value);

    input.value = "";
    document.getElementById("nameMessage").textContent = "";

    displayNames();
}

function sortNames() {
    names.sort(function(a, b) {
        return a.localeCompare(b);
    });

    displayNames();

    document.getElementById("sortedArray").innerHTML =
        names.map(name => `<span>${name}</span>`).join("");

    document.getElementById("nameMessage").textContent =
        "Names sorted alphabetically!";
}

function resetNames() {
    names = [];

    document.getElementById("nameInput").value = "";
    document.getElementById("nameList").innerHTML = "";
    document.getElementById("sortedArray").innerHTML = "";
    document.getElementById("nameMessage").textContent = "";
}

displaySearchArray();
