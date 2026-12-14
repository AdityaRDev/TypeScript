// 1. Creating a Promise
const messagePromise: Promise<string> = new Promise(
    (resolve) => {
        resolve("Promise completed successfully");
    }
);
messagePromise.then((message) => {
    console.log("\n1. Promise:");
    console.log(message);
});

// 2. Async Function
async function getUserName(): Promise<string> {
    return "Aditya";
}


// 3. Async Function with Parameters
async function calculateTotal(
    price: number,
    quantity: number
): Promise<number> {
    return price * quantity;
}

// 4. Interface for User Data
interface User {
    id: number;
    name: string;
    email: string;
}
async function getUser(): Promise<User> {
    return {
        id: 1,
        name: "Aditya",
        email: "aditya@example.com"
    };
}

// 5. Interface for Product Data
interface Product {    
    id: number;
    name: string;
    price: number;
}
async function getProducts(): Promise<Product[]> {
    return [
        { id: 1, name: "Laptop", price: 45000 },
        { id: 2, name: "Mouse", price: 500 },
        { id: 3, name: "Keyboard", price: 1200 }
    ];
}

// 6. Handling Errors with try...catch
async function getData(): Promise<string> {
    throw new Error("Unable to load data");
}

// 7. Main Function
async function main(): Promise<void> {
    // Async function
    const userName = await getUserName();
    console.log("\n2. Async Function:");
    console.log(userName);

    // Async function with parameters
    const total = await calculateTotal(500, 3);
    console.log("\n3. Calculate Total:");
    console.log("Total:", total);

    // User data
    const user = await getUser();
    console.log("\n4. User Data:");
    console.log(user);

    // Product data
    const products = await getProducts();
    console.log("\n5. Product Data:");
    products.forEach((product) => {
        console.log(`${product.name}: ₹${product.price}`);
    });

    // Promise.all()
    const allResults = await Promise.all([
        Promise.resolve("User loaded"),
        Promise.resolve("Products loaded"),
        Promise.resolve("Orders loaded")
    ]);

    console.log("\n6. Promise.all():");
    console.log(allResults);


    // Promise.allSettled()
    const settledResults = await Promise.allSettled([
        Promise.resolve("Operation successful"),
        Promise.reject(new Error("Operation failed")),
        Promise.resolve("Operation completed")
    ]);

    console.log("\n7. Promise.allSettled():");
    settledResults.forEach((result) => {
        if (result.status === "fulfilled") {
            console.log("Success:", result.value);
        } else {
            console.log("Failure:", result.reason);
        }
    });

    // Promise.race()
    const raceResult = await Promise.race([
        Promise.resolve("First result"),
        Promise.resolve("Second result")
    ]);

    console.log("\n8. Promise.race():");
    console.log(raceResult);

    // Promise.any()
    const anyResult = await Promise.any([
        Promise.reject(new Error("First request failed")),
        Promise.resolve("Second request succeeded"),
        Promise.resolve("Third request succeeded")
    ]);

    console.log("\n9. Promise.any():");
    console.log(anyResult);

    // Error handling
    console.log("\n10. Error Handling:");
    try {
        const result = await getData();
        console.log(result);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("Error:", error.message);
        } else {
            console.log("Unknown error occurred");
        }
    }

}

// Run the main function
main().catch((error: unknown) => {
    console.error("Unexpected error:", error);
});


// output:
// 1. Promise:
// Promise completed successfully

// 2. Async Function:
// Aditya

// 3. Calculate Total:
// Total: 1500

// 4. User Data:
// { id: 1, name: 'Aditya', email: 'aditya@example.com' }

// 5. Product Data:
// Laptop: ₹45000
// Mouse: ₹500
// Keyboard: ₹1200

// 6. Promise.all():
// [ 'User loaded', 'Products loaded', 'Orders loaded' ]

// 7. Promise.allSettled():
// Success: Operation successful
// Failure: Error: Operation failed
// Success: Operation completed

// 8. Promise.race():
// First result

// 9. Promise.any():
// Second request succeeded

// 10. Error Handling:
// Error: Unable to load data