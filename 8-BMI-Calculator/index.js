let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));

let bmi = weight / (height * height);

console.log("Your BMI is:", bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("Category: Underweight");
}
else if (bmi >= 18.5 && bmi < 24.9) {
    console.log("Category: Normal Weight");
}
else if (bmi >= 25 && bmi < 29.9) {
    console.log("Category: Overweight");
}
else if (bmi >= 30) {
    console.log("Category: Obesity");
}
else {
    console.log("Category: Between the given ranges");
}
