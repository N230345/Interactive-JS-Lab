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


// ===========================================
// MODULE 3: JAVASCRIPT EVENTS
// ===========================================

// Mouse Events
const mouseEventBox = document.getElementById("mouseEventBox");
const mouseEventOutput = document.getElementById("mouseEventOutput");

mouseEventBox.addEventListener("click", function () {
    mouseEventOutput.textContent = "Mouse clicked!";
});

mouseEventBox.addEventListener("dblclick", function () {
    mouseEventOutput.textContent = "Mouse double-clicked!";
});

mouseEventBox.addEventListener("mouseover", function () {
    mouseEventBox.style.backgroundColor = "#bfdbfe";
    mouseEventOutput.textContent = "Mouse entered the box";
});

mouseEventBox.addEventListener("mouseout", function () {
    mouseEventBox.style.backgroundColor = "#e2e8f0";
    mouseEventOutput.textContent = "Mouse left the box";
});


// Keyboard Events
const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);
});

keyboardInput.addEventListener("keyup", function () {
    keyboardOutput.textContent = "You typed: " + keyboardInput.value;
});


// Form Events
const studentNameInput = document.getElementById("studentName");
const formOutput = document.getElementById("formOutput");

studentNameInput.addEventListener("focus", function () {
    formOutput.textContent = "Input field focused";
});

studentNameInput.addEventListener("blur", function () {
    formOutput.textContent = "Input field lost focus";
});

document.getElementById("demoOrderForm")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        formOutput.textContent =
            "Form submitted by " + studentNameInput.value;
    });


// Window Events
window.addEventListener("load", function () {
    document.getElementById("windowOutput").textContent =
        "Page loaded successfully";
});

window.addEventListener("resize", function () {
    document.getElementById("windowOutput").textContent =
        "Window width: " + window.innerWidth + "px";
});


// ===========================================
// MODULE 4: EVENT HANDLING AND TRIGGERS
// ===========================================

const triggerOutput = document.getElementById("triggerOutput");

// Inline Event Handling
function inlineEventDemo() {
    triggerOutput.textContent = "Inline event executed";
}

// DOM Event Property
document.getElementById("domEventBtn").onclick = function () {
    triggerOutput.textContent = "DOM onclick event executed";
};

// addEventListener()
function showListenerMessage() {
    triggerOutput.textContent = "Event listener executed";
}

const addListenerBtn = document.getElementById("addListenerBtn");

addListenerBtn.addEventListener("click", showListenerMessage);

// removeEventListener()
document.getElementById("removeListenerBtn")
    .addEventListener("click", function () {
        addListenerBtn.removeEventListener(
            "click",
            showListenerMessage
        );

        triggerOutput.textContent = "Event listener removed";
    });

// Programmatic click()
document.getElementById("automaticClickBtn")
    .addEventListener("click", function () {
        document.getElementById("domEventBtn").click();
    });

// dispatchEvent()
document.getElementById("dispatchBtn")
    .addEventListener("click", function () {
        const newEvent = new Event("click");

        document.getElementById("domEventBtn")
            .dispatchEvent(newEvent);
    });

// CustomEvent()
document.addEventListener("canteenMessage", function (event) {
    triggerOutput.textContent = event.detail.message;
});

document.getElementById("customEventBtn")
    .addEventListener("click", function () {
        const customEvent = new CustomEvent("canteenMessage", {
            detail: {
                message: "Custom event triggered successfully!"
            }
        });

        document.dispatchEvent(customEvent);
    });


// ===========================================
// MODULE 5: JAVASCRIPT POPUP BOXES
// ===========================================

// Alert Box
document.getElementById("alertBtn")
    .addEventListener("click", function () {
        alert("Welcome to Campus Canteen!");

        document.getElementById("popupOutput").textContent =
            "Alert box displayed";
    });

// Confirm Box
document.getElementById("confirmBtn")
    .addEventListener("click", function () {
        const answer = confirm("Do you want to continue?");

        if (answer) {
            document.getElementById("popupOutput").textContent =
                "User selected OK";
        } else {
            document.getElementById("popupOutput").textContent =
                "User selected Cancel";
        }
    });

// Prompt Box
document.getElementById("promptBtn")
    .addEventListener("click", function () {
        const name = prompt("Enter your name:");

        if (name !== null && name.trim() !== "") {
            document.getElementById("popupOutput").textContent =
                "Hello, " + name.trim();
        } else {
            document.getElementById("popupOutput").textContent =
                "No name entered";
        }
    });


// ===========================================
// CAMPUS CANTEEN ORDERING SYSTEM
// ===========================================

// Food Menu Data
const canteenFoodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

// Constants
const CANTEEN_GST_RATE = 0.05;
const CANTEEN_DISCOUNT_RATE = 0.10;

// Shopping Cart
let canteenCart = [];

// Function Declaration: Calculate Subtotal
function calculateCartSubtotal() {
    let subtotal = 0;

    for (const item of canteenCart) {
        subtotal += item.price * item.quantity;
    }

    return subtotal;
}

// Function Expression: Calculate GST
const calculateCartGST = function (amount) {
    return amount * CANTEEN_GST_RATE;
};

// Arrow Function: Calculate Discount
const calculateCartDiscount =
    (amount) => amount * CANTEEN_DISCOUNT_RATE;


// Display Food Menu
function displayCanteenMenu(searchText = "") {
    const menuContainer = document.getElementById("foodMenu");

    menuContainer.innerHTML = "";

    const filteredFoods = canteenFoodItems.filter(function (food) {
        return food.name.toLowerCase()
            .includes(searchText.toLowerCase());
    });

    if (filteredFoods.length === 0) {
        menuContainer.textContent = "No food items found.";
        return;
    }

    filteredFoods.forEach(function (food) {
        const card = document.createElement("div");
        card.className = "food-card";

        const name = document.createElement("h3");
        name.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", function () {
            addCanteenItem(food.id);
        });

        // Double-click to view food details
        card.addEventListener("dblclick", function () {
            alert(food.name + " costs ₹" + food.price);
        });

        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(button);

        menuContainer.appendChild(card);
    });
     // Initialize Vanilla Tilt
    VanillaTilt.init(
        menuContainer.querySelectorAll(".food-card"),
        {
            max: 10,
            speed: 600,
            glare: true,
            "max-glare": 0.7
        }
    );
}


// Add Food to Cart
function addCanteenItem(foodId) {
    const food = canteenFoodItems.find(function (item) {
        return item.id === foodId;
    });

    if (!food) {
        return;
    }

    const existingItem = canteenCart.find(function (item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        canteenCart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    updateCanteenCart();

    document.dispatchEvent(new CustomEvent("cartUpdated", {
        detail: {
            message: food.name + " added to cart"
        }
    }));
}


// Increase or Decrease Quantity
function changeCanteenQuantity(foodId, change) {
    const item = canteenCart.find(function (food) {
        return food.id === foodId;
    });

    if (!item) {
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {
        removeCanteenItem(foodId);
        return;
    }

    updateCanteenCart();
}


// Remove Item from Cart
function removeCanteenItem(foodId) {
    canteenCart = canteenCart.filter(function (item) {
        return item.id !== foodId;
    });

    updateCanteenCart();
}


// Update Cart and Bill
function updateCanteenCart() {
    const cartContainer = document.getElementById("cartItems");

    cartContainer.innerHTML = "";

    if (canteenCart.length === 0) {
        cartContainer.textContent = "Your cart is empty.";
    }

    canteenCart.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "cart-row";

        const details = document.createElement("p");
        details.textContent =
            item.name + " | ₹" + item.price +
            " × " + item.quantity +
            " = ₹" + (item.price * item.quantity);

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "−";

        decreaseButton.addEventListener("click", function () {
            changeCanteenQuantity(item.id, -1);
        });

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";

        increaseButton.addEventListener("click", function () {
            changeCanteenQuantity(item.id, 1);
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {
            removeCanteenItem(item.id);
        });

        row.appendChild(details);
        row.appendChild(decreaseButton);
        row.appendChild(increaseButton);
        row.appendChild(removeButton);

        cartContainer.appendChild(row);
    });

    const subtotal = calculateCartSubtotal();
    const gst = calculateCartGST(subtotal);
    const discount = calculateCartDiscount(subtotal);
    const finalTotal = subtotal + gst - discount;

    document.getElementById("cartSubtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("cartGST").textContent =
        gst.toFixed(2);

    document.getElementById("cartDiscount").textContent =
        discount.toFixed(2);

    document.getElementById("cartTotal").textContent =
        finalTotal.toFixed(2);
}


// Search Food Items
document.getElementById("foodSearch")
    .addEventListener("input", function (event) {
        displayCanteenMenu(event.target.value);
    });


// Custom Event Notification
document.addEventListener("cartUpdated", function (event) {
    console.log("Cart Notification:", event.detail.message);
});


// Place Order
document.getElementById("placeOrderBtn")
    .addEventListener("click", function () {

        if (canteenCart.length === 0) {
            alert("Please add food items to your cart.");
            return;
        }

        const confirmed = confirm(
            "Do you want to confirm your order?"
        );

        if (!confirmed) {
            document.getElementById("orderOutput").textContent =
                "Order cancelled.";
            return;
        }

        const customerName = prompt("Enter your name:");

        if (customerName === null ||
            customerName.trim() === "") {
            alert("Customer name is required.");
            return;
        }

        const finalBill =
            document.getElementById("cartTotal").textContent;

        alert(
            "Order placed successfully!\n" +
            "Customer: " + customerName.trim() + "\n" +
            "Final Bill: ₹" + finalBill
        );

        document.getElementById("orderOutput").textContent =
            "Thank you, " + customerName.trim() +
            "! Your order has been placed. " +
            "Final Bill: ₹" + finalBill;

        canteenCart = [];
        updateCanteenCart();
    });


// IIFE: Initialize Canteen Application
(function () {
    displayCanteenMenu();
    updateCanteenCart();

    console.log("Campus Canteen Application Initialized");
})();

// TYPEWRITER JS

const typewriter = new Typewriter('#typewriter', {

    loop: true,
    delay: 30,
    deleteSpeed: 60,
    cursor: '|'

});

typewriter
    .typeString("Welcome to RGUKT Canteen!")
    .pauseFor(1500)
    .deleteAll()

    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()

    .typeString("Fresh Food, Happy Campus!")
    .pauseFor(1500)
    .deleteAll()

    .start();

// PARTICLES JS

particlesJS("particles-js", {

    "particles": {

        "number": {
            "value": 50,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#faf616"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.5
        },

        "size": {
            "value": 7,
            "random": true
        },

        "line_linked": {
            "enable": false,
            "distance": 150,
            "color": "#ffffff",
            "opacity": 0.3,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {

        "detect_on": "canvas",

        "events": {

            "onhover": {
                "enable": true,
                "mode": "repulse"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            },

            "resize": true
        },

        "modes": {

            "repulse": {
                "distance": 100,
                "duration": 0.4
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true

});