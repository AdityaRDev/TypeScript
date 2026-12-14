# Chapter 26: Async TypeScript

## 1. Introduction

Asynchronous programming allows JavaScript and TypeScript to perform operations that take time without blocking the rest of the program.

Examples include:

- Fetching data from an API
- Reading files
- Accessing a database
- Sending information to a server
- Waiting for a response from another service

TypeScript supports asynchronous programming using:

- Promises
- `async` functions
- `await`
- Promise methods such as `Promise.all()` and `Promise.race()`

## 2. Synchronous vs Asynchronous Programming

### Synchronous programming

Synchronous code executes one operation after another. Each operation waits for the previous operation to finish.

```ts
console.log("First");
console.log("Second");
console.log("Third");
```

Output:

```text
First
Second
Third
```

### Asynchronous programming

Asynchronous operations can complete later. The program can continue executing other code while waiting.

```ts
console.log("First");

Promise.resolve().then(() => {
    console.log("Second");
});

console.log("Third");
```

Output:

```text
First
Third
Second
```

The Promise callback runs after the current synchronous code finishes.

## 3. What Is a Promise?

A Promise represents the eventual result of an asynchronous operation.

A Promise has three states:

| State | Meaning |
|---|---|
| Pending | The operation has not finished |
| Fulfilled | The operation completed successfully |
| Rejected | The operation failed |

Example:

```ts
const result: Promise<string> = Promise.resolve("Success");

result.then((message) => {
    console.log(message);
});
```

Output:

```text
Success
```

`Promise<string>` means that the Promise will eventually produce a string when fulfilled.

Other examples:

```ts
const numberResult: Promise<number> =
    Promise.resolve(100);

const booleanResult: Promise<boolean> =
    Promise.resolve(true);
```

## 4. Creating a Promise with Promise<T>

You can create your own Promise using the `Promise` constructor.

Syntax:

```ts
const promise = new Promise<Type>((resolve, reject) => {
    // Asynchronous operation
});
```

- `resolve()` completes the Promise successfully.
- `reject()` completes the Promise with an error.
- `Type` describes the value produced when the Promise succeeds.

Example:

```ts
const myPromise = new Promise<string>((resolve) => {
    resolve("Data received successfully");
});

myPromise.then((message) => {
    console.log(message);
});
```

Output:

```text
Data received successfully
```

Example with rejection:

```ts
const failedPromise = new Promise<string>((resolve, reject) => {
    reject(new Error("Something went wrong"));
});

failedPromise.catch((error: unknown) => {
    if (error instanceof Error) {
        console.log(error.message);
    }
});
```

Output:

```text
Something went wrong
```

## 5. Promise.then(), catch() and finally()

These methods help you handle Promise results.

### then()

Runs when a Promise is fulfilled.

```ts
Promise.resolve(100).then((value) => {
    console.log(value);
});
```

### catch()

Runs when a Promise is rejected.

```ts
Promise.reject(new Error("Failed"))
    .catch((error: unknown) => {
        if (error instanceof Error) {
            console.log(error.message);
        }
    });
```

### finally()

Runs after the Promise settles, whether it succeeds or fails.

```ts
Promise.resolve("Completed")
    .finally(() => {
        console.log("Operation finished");
    });
```

## 6. Async Functions

The `async` keyword makes a function return a Promise.

Example:

```ts
async function getMessage(): Promise<string> {
    return "Hello TypeScript";
}

getMessage().then((message) => {
    console.log(message);
});
```

Output:

```text
Hello TypeScript
```

Even though the function returns a normal string, its actual return type is `Promise<string>`.

Another example:

```ts
async function getNumber(): Promise<number> {
    return 500;
}
```

## 7. Await Keyword

The `await` keyword waits for a Promise to settle and gives you its fulfilled value.

It can be used inside an `async` function.

Example:

```ts
function getUserName(): Promise<string> {
    return Promise.resolve("Aditya");
}

async function displayUser(): Promise<void> {
    const name = await getUserName();

    console.log(name);
}

displayUser();
```

Output:

```text
Aditya
```

Without `await`, you work with the Promise itself. With `await`, you work with its fulfilled value.

## 8. Async Function with Parameters

Async functions can accept parameters and return typed Promises.

```ts
async function calculateTotal(
    price: number,
    quantity: number
): Promise<number> {
    return price * quantity;
}

async function main(): Promise<void> {
    const total = await calculateTotal(500, 3);

    console.log("Total:", total);
}

main();
```

Output:

```text
Total: 1500
```

## 9. Error Handling with try...catch

An awaited Promise rejection can be handled using `try...catch`.

Example:

```ts
async function getData(): Promise<string> {
    throw new Error("Unable to load data");
}

async function main(): Promise<void> {
    try {
        const result = await getData();

        console.log(result);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("Error:", error.message);
        } else {
            console.log("Unknown error");
        }
    }
}

main();
```

Output:

```text
Error: Unable to load data
```

Use `unknown` for caught errors and check the error type before accessing its properties.

## 10. Promise.all()

`Promise.all()` runs multiple Promises concurrently and fulfils when all of them fulfil.

It returns an array of results in the same order as the input Promises.

Example:

```ts
async function main(): Promise<void> {
    const results = await Promise.all([
        Promise.resolve("User"),
        Promise.resolve("Products"),
        Promise.resolve("Orders")
    ]);

    console.log(results);
}

main();
```

Output:

```text
[ 'User', 'Products', 'Orders' ]
```

Important: If any Promise rejects, `Promise.all()` rejects.

Use it when every operation must succeed for you to use the combined result.

## 11. Promise.allSettled()

`Promise.allSettled()` waits until every Promise has settled, whether fulfilled or rejected.

Example:

```ts
async function main(): Promise<void> {
    const results = await Promise.allSettled([
        Promise.resolve("Success"),
        Promise.reject(new Error("Failed")),
        Promise.resolve("Completed")
    ]);

    results.forEach((result) => {
        if (result.status === "fulfilled") {
            console.log("Value:", result.value);
        } else {
            console.log("Error:", result.reason);
        }
    });
}

main();
```

Output:

```text
Value: Success
Error: Error: Failed
Value: Completed
```

Use `Promise.allSettled()` when you need the result of every operation, including failures.

## 12. Promise.race()

`Promise.race()` settles with the result of the first Promise to settle.

The first one can either fulfil or reject.

Example:

```ts
async function main(): Promise<void> {
    const result = await Promise.race([
        Promise.resolve("First result"),
        Promise.resolve("Second result")
    ]);

    console.log(result);
}

main();
```

Output:

```text
First result
```

This example uses already-fulfilled Promises, so the first input wins. With pending Promises, the one that settles first wins.

## 13. Promise.any()

`Promise.any()` fulfils with the first Promise that fulfils.

Unlike `Promise.race()`, a rejection does not immediately make `Promise.any()` reject if another Promise can still fulfil.

Example:

```ts
async function main(): Promise<void> {
    const result = await Promise.any([
        Promise.reject(new Error("First failed")),
        Promise.resolve("Second succeeded"),
        Promise.resolve("Third succeeded")
    ]);

    console.log(result);
}

main();
```

Output:

```text
Second succeeded
```

If every Promise rejects, `Promise.any()` rejects with an `AggregateError`.

## 14. Comparing Promise Methods

| Method | Behaviour |
|---|---|
| `Promise.all()` | Fulfils when all fulfil; rejects if one rejects |
| `Promise.allSettled()` | Waits for all Promises to settle |
| `Promise.race()` | Uses the first Promise to settle |
| `Promise.any()` | Uses the first Promise to fulfil |

## 15. Async Functions with Interfaces

You can use interfaces to describe the data returned by asynchronous functions.

Example:

```ts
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

async function main(): Promise<void> {
    const user = await getUser();

    console.log(user.name);
    console.log(user.email);
}

main();
```

The return type `Promise<User>` means that the function produces a Promise that fulfils with a `User` object.

## 16. API-Style Data Handling

An API often returns data in JSON format. Define an interface to describe the expected structure.

Example:

```ts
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

async function main(): Promise<void> {
    const products = await getProducts();

    products.forEach((product) => {
        console.log(product.name, product.price);
    });
}

main();
```

Output:

```text
Laptop 45000
Mouse 500
Keyboard 1200
```

This example uses local sample data to demonstrate API-style typing without requiring an internet connection.

## 17. TypeScript with fetch()

The `fetch()` function makes HTTP requests and returns a Promise containing a Response.

Example:

```ts
interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

async function getPost(): Promise<void> {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const post: Post = await response.json() as Post;

        console.log(post.title);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
}

getPost();
```

Important points:

- `fetch()` returns a Promise.
- `response.json()` also returns a Promise.
- `response.ok` checks whether the HTTP response has a successful status.
- TypeScript does not automatically validate the JSON data against your interface. The type assertion only tells the compiler what you expect.

This example requires an internet connection when you run it.

## 18. Loading, Success and Error States

Applications commonly show three states while loading data:

- Loading: data is being requested.
- Success: data was received.
- Error: the request failed.

Example:

```ts
interface ApiUser {
    id: number;
    name: string;
}

async function loadUser(): Promise<void> {
    console.log("Loading...");

    try {
        const user: ApiUser = {
            id: 1,
            name: "Aditya"
        };

        console.log("Success:", user.name);
    } catch (error: unknown) {
        console.log("Unable to load user");
    }
}

loadUser();
```

This is a simplified example of application state handling.

## 19. Important Points

- A Promise represents a future result.
- `Promise<T>` describes the fulfilment value's type.
- An `async` function always returns a Promise.
- `await` can be used inside an async function.
- Use `try...catch` to handle rejected awaited Promises.
- Use `Promise.all()` when all operations must succeed.
- Use `Promise.allSettled()` to inspect every result.
- Use `Promise.race()` for the first Promise to settle.
- Use `Promise.any()` for the first Promise to fulfil.
- Use interfaces to describe expected API data.
- Type assertions do not validate API response data at runtime.

## 20. Practice Tasks

1. Create a Promise that returns your name.
2. Create an async function that returns a number.
3. Write an async function that adds two numbers.
4. Handle a rejected Promise using `catch()`.
5. Handle an async function error using `try...catch`.
6. Use `Promise.all()` to collect three numbers.
7. Use `Promise.allSettled()` with fulfilled and rejected Promises.
8. Compare `Promise.race()` and `Promise.any()`.
9. Create a `Student` interface and return a Student using an async function.
10. Create a `Product` interface and return an array of products from an async function.

## 21. Chapter Summary

In this chapter, you learned asynchronous programming in TypeScript, including:

- Promises and their states
- `Promise<T>`
- `then()`, `catch()` and `finally()`
- `async` and `await`
- Error handling
- Promise utility methods
- Async functions with interfaces
- API-style data handling and `fetch()`

