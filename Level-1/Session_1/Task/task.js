/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";



// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "Cairo, Egypt";

console.log(hungerLevel, typeof hungerLevel);
console.log(isPizzaHot, typeof isPizzaHot);
console.log(deliveryAddress, typeof deliveryAddress);


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let pizzaCost = "85";
let tip = 15;

let total = Number(pizzaCost) + tip + Number(true);
console.log(total);



// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill = Number(pizzaCost) + tip;
let minutesWaiting = 45 + 15;
console.log(totalBill);
console.log(minutesWaiting);

if (minutesWaiting % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}



// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

console.log(2 + 3 * 4 - 1);
console.log((2 + 3) * (4 - 1));


// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if (isPizzaHot && hungerLevel > 7) {
    console.log("OPEN THE DOOR AND SPRINT..");
} else if (hungerLevel >= 5 && hungerLevel <= 7) {
    console.log("Walk, you Have dignity");
} else {
    console.log("Order sushi next Time");
}


// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

// Expression: produces a value (true or false)
let isHungry = hungerLevel > 5;

// Statement: performs an action based on a condition
if (isHungry) {
    console.log("Ahmed is hungry");
}



// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));


// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`${studentName} ordered a ${pizzaFlavor} pizza for ${totalBill} pounds and waited ${minutesWaiting} minutes.`);


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["Cheese", "Olives", "Mushrooms"];

let order = {
    customer: studentName,
    flavor: pizzaFlavor,
    isDelivered: false
};

order.isDelivered = true;
console.log(order);


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================


// Calculate the total price including the tip
function calculateTotal(price, tip) {
    return price + tip;
}

const calculateTotalArrow = (price, tip) => price + tip;

console.log(calculateTotal(85, 15));
console.log(calculateTotalArrow(85, 15));

console.log(calculateTotal(85, 15) === calculateTotalArrow(85, 15));

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================


let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < stops.length; i++) {
    console.log(`Delivering to ${stops[i]}...`);

    if (stops[i] === "Ahmed") {
        break;
    }
}
// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

/*
Ahmed ordered a pizza late at night.
Khaled got lost because his GPS stopped working.
This program helps him deliver the pizza to Ahmed.
*/


// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
