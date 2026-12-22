let canteenName = "Fresh Bites";
let foodItem = "Veg Fried Rice";
let price = 60;
let quantity = 2;

function demonstrateVariableTypes() {

    var collegeName = "RGUKT Nuzvid";
    collegeName = "RGUKT";

    let foodItem = "Biryani";
    foodItem = "Veg Fried Rice";

    const gstRate = 5;

    console.log("Using var:", collegeName);
    console.log("Using let:", foodItem);
    console.log("Using const:", gstRate);
}
document.getElementById("variableTypesBtn")
.addEventListener("click", demonstrateVariableTypes);

//activity 2

function demonstrateScope() {
    var billAmount = 500;
    console.log("Inside function - Global:", canteenName);

    console.log("Inside function - Function:", billAmount);
    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("Inside block - Discount:", discount);
        console.log("Inside block - GST:", gst);
    }

    console.log("Outside block - Bill Amount:", billAmount);

}

document.getElementById("scopeBtn")
.addEventListener("click", demonstrateScope);


function demonstrateLexicalScope() {

    let totalAmount = 500;

    function displayBill() {

        let message = "Your canteen bill is:";

        console.log(message);
        console.log(totalAmount);

    }

    displayBill();

}

document.getElementById("lexicalBtn")
.addEventListener("click", demonstrateLexicalScope);

//module-2


function calculateTotal(price, quantity) {
    let total = price * quantity;
    return total;
}

function demonstrateFunctionDeclaration() {

    let foodPrice = 150;
    let foodQuantity = 3;

    let bill = calculateTotal(foodPrice, foodQuantity);

    console.log("Food Item: Biryani");
    console.log("Price:", foodPrice);
    console.log("Quantity:", foodQuantity);
    console.log("Total Price:", bill);

}
document.getElementById("functionDeclarationBtn")
.addEventListener("click", demonstrateFunctionDeclaration);



const calculateGST = function(amount) {

    let gstRate = 5;

    let gstAmount = (amount * gstRate) / 100;

    return gstAmount;
};

function demonstrateFunctionExpression() {

    let billAmount = 500;

    let gst = calculateGST(billAmount);

    console.log("Bill Amount:", billAmount);
    console.log("GST Rate: 5%");
    console.log("GST Amount:", gst);
    console.log("Final Amount:", billAmount + gst);

}

document.getElementById("functionExpressionBtn")
.addEventListener("click", demonstrateFunctionExpression);


const calculateDiscount = (amount) => {

    let discountRate = 10;

    let discount = (amount * discountRate) / 100;

    return discount;
};

function demonstrateArrowFunction() {

    let billAmount = 500;

    let discount = calculateDiscount(billAmount);

    let finalAmount = billAmount - discount;

    console.log("Original Bill:", billAmount);
    console.log("Discount Rate: 10%");
    console.log("Discount Amount:", discount);
    console.log("Final Amount:", finalAmount);

}

document.getElementById("arrowFunctionBtn")
.addEventListener("click", demonstrateArrowFunction);

document.getElementById("anonymousFunctionBtn")
.addEventListener("click", function() {
    console.log("Anonymous function executed!");
    console.log("Order button clicked");
});

document.getElementById("iifeBtn")
.addEventListener("click", function() {

    (function() {
        console.log("Canteen application initialized");
        console.log("IIFE executed successfully!");
    })();

});

// 1. No parameters and no return value
function welcomeCustomer() {
    console.log("Welcome to RGUKT Canteen!");
}


// 2. Parameters but no return value
function displayFoodDetails(item, price) {
    console.log("Food Item:", item);
    console.log("Price:", price);
}


// 3. No parameters but has a return value
function getCanteenName() {
    return "Campus Canteen";
}


// 4. Parameters and a return value
function calculateFoodBill(price, quantity) {
    return price * quantity;
}


// Demonstration function
function demonstrateParameterReturnTypes() {

    console.log("TYPE 1: No Parameters, No Return");
    welcomeCustomer();

    console.log("TYPE 2: Parameters, No Return");
    displayFoodDetails("Veg Fried Rice", 80);

    console.log("TYPE 3: No Parameters, With Return");
    let name = getCanteenName();
    console.log("Canteen Name:", name);

    console.log("TYPE 4: Parameters, With Return");
    let total = calculateFoodBill(80, 3);
    console.log("Total Bill:", total);

}

document.getElementById("parameterReturnBtn")
.addEventListener("click", demonstrateParameterReturnTypes);
