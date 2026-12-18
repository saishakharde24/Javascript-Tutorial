let age = Number(prompt("Enter your age:"));
let citizenship = prompt("Are you a citizen? (yes/no)").toLowerCase();

let eligible = (age >= 18) && !(citizenship === "no");

if (eligible && citizenship === "yes") {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}
