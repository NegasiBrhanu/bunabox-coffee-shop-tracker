//store shop information 
const shop = {
  name: "BunaBox Coffee Shop",
  location: "Addis Ababa",
  owner : "Hana",

  details: {
    type: "Coffee Shop",
    currency: "ETB",
  }
};

console.log("======================================================");
console.log("          BUNABOX COFFEE SHOP");
console.log("              DAILY REPORT");
console.log("======================================================");


console.log(`Shop Name: ${shop.name}`);
console.log(`Location: ${shop.location}`);
console.log(`Owner: ${shop.owner}`);


const orders = [
    {
        orderId:"#001",
        customerName: "Abel",
        item: "coffee",
        quantity: 2,
        price: 80,
        paymentStatus: "Paid",
        //note : "No sugar"  (optional)
    },
    {
        orderId:"#002",
        customerName: "Sara",
        item: "Tea",
        quantity: 1,
        price: 40,
        paymentStatus: "Paid",
        //note : "Extra sugar"
    },
    {
        orderId:"#003",
        customerName: "Dawit",
        item: "Sandwich",
        quantity: 2,
        price: 120,
        paymentStatus: "Pending",
        //note : "No foam"
    },
    {
        orderId:"#004",
        customerName: "Liya",
        item: "Macchiato",
        quantity: 1,  
        price: 100,
        paymentStatus: "Paid",
        //note : "Extra foam"
    },
    {
        orderId:"#005",
        customerName: "Mahi",
        item: "Juice",
        quantity: 1,
        price: 90,
        paymentStatus: "Paid",
        //note : "Extra ice"
    },
    {
        orderId:"#006",
        customerName: "Nahom",
        item: "Cake",  
        quantity: 2,
        price: 70,
        paymentStatus: "Pending",
        //note : "No sugar"
    },
];

// CUSTOMER ORDERS

console.log("\nCUSTOMER ORDERS");
console.log("------------------------------------------------------------");

console.log("Order      Customer    Item          Qty    Total       Status");
console.log("------------------------------------------------------------");

orders.forEach((order) => {
    const totalPrice = order.quantity * order.price;

    console.log(
        `${order.orderId}       ${order.customerName}       ${order.item}       ${order.quantity}      ${totalPrice} ETB       ${order.paymentStatus}`
    );
});

console.log("------------------------------------------------------------");
// ORDER ANALYSIS
const totalOrders = orders.length;

//count paid orders
const paidOrders = orders.filter(
    order => order.paymentStatus === "Paid"
);
//count pending orders
const pendingOrders = orders.filter(
    order => order.paymentStatus === "Pending"
);
//calculate revenue collected
const revenue = paidOrders.reduce(
    (sum, order) => sum + (order.quantity * order.price), 0
);
//calculate outstanding amount
const outstandingAmount = pendingOrders.reduce(
    (sum, order) => sum + (order.quantity * order.price), 0
);
// Calculate total order value
const totalOrderValue = orders.reduce(
    (sum, order) => sum + (order.quantity * order.price), 0
);
//calculate average order value
const averageOrderValue = totalOrderValue / totalOrders;


// ORDER SUMMARY
console.log("--------------------------------------------------")
console.log("\nORDER SUMMARY");
console.log("--------------------------------------------");
console.log(`Total Orders: ${totalOrders}`);
console.log(`Paid Orders: ${paidOrders.length}`);
console.log(`Pending Orders: ${pendingOrders.length}`);

// FINANCIAL SUMMARY
console.log("\nFINANCIAL SUMMARY");
console.log("--------------------------------------------");
console.log(`Revenue Collected: ${revenue} ETB`);
console.log(`Outstanding Amount: ${outstandingAmount} ETB`);
console.log(`Total Order Value: ${totalOrderValue} ETB`);
console.log(`Average Order Value: ${averageOrderValue.toFixed(2)} ETB`);

//most expensive order
const expensiveOrder = orders.reduce((highest, order) =>  {
    const currentTotal = order.quantity * order.price;
    const highestTotal = highest.quantity * highest.price;

    return currentTotal > highestTotal ? order :highest;

}
);
console.log("\nMOST EXPENSIVE ORDER");
console.log("--------------------------------------------");

console.log(`Customer: ${expensiveOrder.customerName}`);
console.log(`Item: ${expensiveOrder.item}`);
console.log(`Order Total: ${expensiveOrder.quantity * expensiveOrder.price} ETB`);
console.log(`Payment Status: ${expensiveOrder.paymentStatus}`);


const uniqueItems = [...new Set(orders.map(order => order.item))

];
console.log("\nUNIQUE ITEMS ORDERED");
console.log("--------------------------------------------");

uniqueItems.forEach(item => 
    console.log(item));

//Search for a customer
const searchCustomer = "Liya";

const customerOrder = orders.find(
  order => order.customerName === searchCustomer
);

console.log("\nCUSTOMER SEARCH");
console.log("--------------------------------------------");


console.log(`Searching for: ${searchCustomer}`);

if (customerOrder) {
  console.log(`Customer: ${customerOrder.customerName}`);
  console.log(`Item: ${customerOrder.item}`);
  console.log(`Quantity: ${customerOrder.quantity}`);
  console.log(`Payment Status: ${customerOrder.paymentStatus}`);
} else {
  console.log("Customer not found!");
}

console.log("======================================================");
console.log("\0=nEND OF REPORT")
console.log("======================================================");


