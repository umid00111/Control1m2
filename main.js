
var city = "Ош";


let age = 15;


const country = "Кыргызстан";



let name = "Умид";


let score = 22;


let isStudent = true;


let emptyValue = null;

о
let futureValue;

let family = {
    father: "Азизбек",
    mother: "Матлюба",
    address: {
        city: "Ош",
        country: "Кыргызстан"
    }
};


// Унарный плюс
let unaryPlus = +"123";

// Плюс и пустая строка
let emptyStringPlus = +"";


// Тернарный оператор
let result = score > 18
    ? "Число больше 18"
    : "Число меньше или равно 18";


// Вывод в консоль
console.log("var:", city);
console.log("let:", age);
console.log("const:", country);

console.log("String:", name);
console.log("Number:", score);
console.log("Boolean:", isStudent);
console.log("Null:", emptyValue);
console.log("Undefined:", futureValue);
console.log("Object:", family);

console.log('+"123" =', unaryPlus);
console.log("+'' =", emptyStringPlus);

console.log("Тернарный оператор:", result);