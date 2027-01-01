# Chapter 28: TypeScript with APIs

## 1. Introduction

API stands for **Application Programming Interface**.

An API allows two software applications to communicate and exchange information.

For example:

- A weather application gets weather information from a weather API.
- An online shopping website gets product information from a server.
- A banking application communicates with a banking server.
- A student management application gets student records from a database through an API.

TypeScript can communicate with APIs using the JavaScript `fetch()` function.

## 2. What Is an API?

An API acts as a connection between different applications.

Example:

A frontend application requests student information from a backend API.

```text
Frontend Application
        |
        | HTTP Request
        v
     Backend API
        |
        | Database Query
        v
      Database
        |
        | Student Data
        v
     Backend API
        |
        | HTTP Response
        v
Frontend Application
```

The frontend does not need to connect directly to the database. It communicates with the backend through an API.

## 3. What Is a REST API?

REST stands for Representational State Transfer.

A REST API is an API design style that commonly uses HTTP methods to work with resources.

Example API endpoints:

```text
GET    /users
GET    /users/1
POST   /users
PUT    /users/1
PATCH  /users/1
DELETE /users/1
```

These endpoints represent operations on user resources.

## 4. HTTP Methods

HTTP methods tell the server what operation the client wants to perform.

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create new data |
| PUT | Replace existing data |
| PATCH | Update part of existing data |
| DELETE | Delete data |

Examples:

```ts
fetch("https://jsonplaceholder.typicode.com/posts");
```

The default method is GET.

To send a POST request:

```ts
fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST"
});
```

## 5. What Is JSON?

JSON stands for JavaScript Object Notation.

It is a common format for exchanging data between applications.

Example JSON:

```json
{
    "id": 1,
    "name": "Aditya",
    "email": "aditya@example.com"
}
```

JSON supports:

- Strings
- Numbers
- Booleans
- Arrays
- Objects
- Null

JSON is commonly used in API requests and responses.

## 6. What Is fetch()?

The `fetch()` function sends HTTP requests to a server.

It returns a Promise containing a Response object.

Example:

```ts
fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
    })
    .catch((error: unknown) => {
        console.log(error);
    });
```

The `fetch()` function is asynchronous.

It is commonly used with `async` and `await`.

## 7. Using fetch() with async and await

Example:

```ts
async function getData(): Promise<void> {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    const data: unknown = await response.json();

    console.log(data);
}

getData();
```

Explanation:

1. `async` makes the function asynchronous.
2. `await` waits for the Promise to settle.
3. `fetch()` sends the HTTP request.
4. `response.json()` reads the response body and parses JSON.
5. The parsed data is displayed.

Important: `response.json()` does not automatically validate the data against a TypeScript interface.

## 8. Checking API Response Status

An HTTP request can complete even when the server returns an error status such as 404 or 500.

Therefore, check `response.ok`.

Example:

```ts
async function getData(): Promise<void> {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data: unknown = await response.json();

    console.log(data);
}
```

Common HTTP status codes:

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

## 9. Creating Interfaces for API Data

TypeScript interfaces describe the expected structure of API data.

Example:

```ts
interface User {
    id: number;
    name: string;
    email: string;
}
```

You can use this interface when working with user data.

```ts
const user: User = {
    id: 1,
    name: "Aditya",
    email: "aditya@example.com"
};
```

Important: An interface describes the expected structure at compile time. It does not validate external API data at runtime.

## 10. GET Request

A GET request retrieves information from a server.

Example:

```ts
interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

async function getPosts(): Promise<Post[]> {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
        throw new Error("Unable to fetch posts");
    }

    const data: unknown = await response.json();

    return data as Post[];
}
```

The API returns a list of posts.

The type assertion tells TypeScript to treat the data as `Post[]`, but it does not check the response structure.

## 11. POST Request

A POST request sends new data to the server.

Example:

```ts
interface NewPost {
    userId: number;
    title: string;
    body: string;
}

async function createPost(post: NewPost): Promise<void> {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(post)
        }
    );

    if (!response.ok) {
        throw new Error("Unable to create post");
    }

    const data: unknown = await response.json();

    console.log(data);
}
```

Important concepts:

- `method`: Specifies the HTTP method.
- `headers`: Provides information about the request.
- `Content-Type`: Tells the server that the request body contains JSON.
- `JSON.stringify()`: Converts a JavaScript value into JSON text.

JSONPlaceholder is a testing API. Its POST requests simulate creation and do not permanently save data.

## 12. PUT Request

PUT is commonly used to replace an existing resource.

Example:

```ts
async function updatePost(
    id: number,
    post: NewPost
): Promise<void> {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(post)
        }
    );

    if (!response.ok) {
        throw new Error("Unable to update post");
    }

    const data: unknown = await response.json();

    console.log(data);
}
```

## 13. PATCH Request

PATCH is commonly used to update only selected fields.

Example:

```ts
async function updatePostTitle(
    id: number,
    title: string
): Promise<void> {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        }
    );

    if (!response.ok) {
        throw new Error("Unable to update post title");
    }

    const data: unknown = await response.json();

    console.log(data);
}
```

## 14. DELETE Request

DELETE is used to request deletion of a resource.

Example:

```ts
async function deletePost(id: number): Promise<void> {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {
        throw new Error("Unable to delete post");
    }

    console.log("Post deletion request successful");
}
```

A successful DELETE request may return status 204, which means there is no response body to parse.

## 15. Error Handling with try and catch

API requests can fail for different reasons:

- Internet connection problems.
- Server errors.
- Invalid URLs.
- Invalid response data.
- Request timeouts or other network failures.

Use `try...catch` to handle errors.

Example:

```ts
async function loadUsers(): Promise<void> {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data: unknown = await response.json();

        console.log(data);

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log(error.message);
        } else {
            console.log("An unknown error occurred");
        }
    }
}
```

## 16. Type Assertion and Runtime Validation

External API data should not automatically be trusted.

This example uses a type assertion:

```ts
const data: unknown = await response.json();

const posts = data as Post[];
```

This tells TypeScript to treat the value as `Post[]`. It does not prove that the data has the correct properties.

A basic runtime check can be written as:

```ts
function isPost(value: unknown): value is Post {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const post = value as Record<string, unknown>;

    return (
        typeof post.id === "number" &&
        typeof post.userId === "number" &&
        typeof post.title === "string" &&
        typeof post.body === "string"
    );
}
```

This checks whether one value has the expected Post structure.

For production applications, use suitable validation for the complete API response, including arrays and nested objects.

## 17. Query Parameters

Query parameters send additional information through a URL.

Example:

```text
https://example.com/users?page=1&limit=10
```

Here:

- `page=1` specifies the page.
- `limit=10` specifies the number of results.

Use `URLSearchParams`:

```ts
const params = new URLSearchParams({
    page: "1",
    limit: "10"
});

const url = `https://example.com/users?${params.toString()}`;

console.log(url);
```

## 18. API Headers

Headers provide additional information about an HTTP request or response.

Example:

```ts
const response = await fetch("https://example.com/api/users", {
    method: "GET",
    headers: {
        "Accept": "application/json",
        "Authorization": "Bearer YOUR_TOKEN"
    }
});
```

Important: Do not put secret API keys or private tokens directly into frontend TypeScript code. Browser code can be inspected by users. Keep confidential credentials on a backend server.

## 19. Loading, Success and Error States

When working with APIs, a webpage should show the current request status.

Common states:

| State | Meaning |
|---|---|
| Loading | Request is running |
| Success | Data was received |
| Error | Request failed |

Example:

```ts
let isLoading = true;

try {
    console.log("Loading data");

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
        throw new Error("Request failed");
    }

    console.log("Data loaded successfully");

} catch (error: unknown) {
    console.log("Error loading data");

} finally {
    isLoading = false;
}
```

## 20. Practical Project: API Posts Viewer

In this chapter's practical project, you will create a small application that retrieves posts from JSONPlaceholder.

The application will:

1. Request posts from an API.
2. Display post titles and descriptions.
3. Show a loading message.
4. Show an error message if the request fails.
5. Allow the user to reload the posts.
6. Use a TypeScript interface for post data.

You will practise using `fetch()`, `async`, `await`, interfaces, DOM methods and error handling.

## 21. Important Points

- API stands for Application Programming Interface.
- REST APIs commonly use HTTP methods.
- GET retrieves data.
- POST creates data.
- PUT replaces data.
- PATCH updates selected fields.
- DELETE requests resource deletion.
- JSON is a common data exchange format.
- `fetch()` returns a Promise.
- `response.json()` parses JSON response data.
- `response.ok` helps check HTTP success status.
- Interfaces describe expected data structures.
- Type assertions do not validate API data.
- Use runtime validation for external data.
- Use try and catch to handle errors.
- Never expose secret API keys in frontend code.

## 22. Practice Tasks

1. Fetch all posts from JSONPlaceholder.
2. Fetch a single post using its ID.
3. Fetch all users from an API.
4. Create a POST request with a new post.
5. Update a post using PUT.
6. Update a post title using PATCH.
7. Send a DELETE request.
8. Handle HTTP errors using try and catch.
9. Create an interface for product data.
10. Build a webpage that displays API data with loading and error messages.

## 23. Chapter Summary

In this chapter, you learned:

- API fundamentals
- REST APIs
- HTTP methods
- JSON data
- Fetch API
- GET, POST, PUT, PATCH and DELETE
- API response status
- TypeScript interfaces for API data
- Error handling
- Query parameters and headers
- Runtime validation
- Displaying API data in a webpage
