let total = Number(prompt("Enter the total purchase amount:"));

if (total > 100) {
    let discount = total * 0.10;
    total -= discount;
    console.log("10% discount applied.");
} else {
    console.log("No discount applied.");
}

console.log("Final amount to pay: $", total);
