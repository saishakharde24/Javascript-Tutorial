let length = Number(prompt("Enter the length of rectangle:"));
let width = Number(prompt("Enter the width of rectangle:"));

let perimeter = 2 * (length + width);

let area = length * width;

console.log("Perimeter of rectangle:", perimeter);
console.log("Area of rectangle:", area);

console.log("Is perimeter greater than area?", perimeter > area);
