# Chapter 27: DOM and Browser TypeScript

## 1. Introduction

DOM stands for **Document Object Model**.

The DOM represents an HTML document as a tree of objects. JavaScript and TypeScript can use the DOM to access and change webpage content.

For example, you can use TypeScript to:

- Change text on a webpage.
- Change HTML styles.
- Handle button clicks.
- Read input values.
- Validate forms.
- Create and remove HTML elements.
- Display messages dynamically.

## 2. What Is the DOM?

Consider this HTML:

```html
<h1>Hello World</h1>
<p>Welcome to TypeScript</p>
```

The browser creates a DOM representation of these elements.

TypeScript can access the elements and change their content.

```ts
document.title = "My TypeScript Website";
```

The `document` object represents the current HTML document.

## 3. The document Object

The `document` object provides methods and properties to work with webpage elements.

Common DOM methods:

| Method | Purpose |
|---|---|
| `getElementById()` | Finds an element using its ID |
| `querySelector()` | Finds the first matching CSS selector |
| `querySelectorAll()` | Finds all matching elements |
| `createElement()` | Creates a new HTML element |
| `createTextNode()` | Creates a text node |

Example:

```ts
const heading = document.getElementById("heading");

console.log(heading);
```

HTML:

```html
<h1 id="heading">Hello TypeScript</h1>
```

## 4. getElementById()

This method selects an HTML element using its ID.

Example:

```ts
const heading = document.getElementById("heading");

if (heading) {
    heading.textContent = "Welcome to TypeScript";
}
```

HTML:

```html
<h1 id="heading">Hello World</h1>
```

Output on the webpage:

```text
Welcome to TypeScript
```

Important: `getElementById()` can return `null` if the element does not exist. Always handle that possibility when strict null checking is enabled.

## 5. querySelector()

`querySelector()` selects the first element that matches a CSS selector.

Example:

```ts
const heading = document.querySelector("h1");
const box = document.querySelector(".box");
const button = document.querySelector("#submitButton");
```

CSS selector examples:

| Selector | Selects |
|---|---|
| `"h1"` | First h1 element |
| `".box"` | First element with class box |
| `"#heading"` | Element with ID heading |
| `"p"` | First paragraph |

You can specify an expected element type:

```ts
const heading = document.querySelector<HTMLHeadingElement>("h1");

if (heading) {
    heading.textContent = "Hello";
}
```

## 6. querySelectorAll()

This method selects all elements matching a CSS selector.

It returns a NodeList.

Example:

```ts
const paragraphs = document.querySelectorAll<HTMLParagraphElement>("p");

paragraphs.forEach((paragraph) => {
    paragraph.style.color = "blue";
});
```

This changes the text color of every paragraph to blue.

## 7. Changing Text Content

You can change the text of an HTML element using `textContent`.

Example:

```ts
const message = document.getElementById("message");

if (message) {
    message.textContent = "Text updated successfully";
}
```

HTML:

```html
<p id="message">Original message</p>
```

`textContent` treats the assigned value as text rather than HTML markup.

## 8. innerHTML

`innerHTML` reads or changes the HTML content inside an element.

Example:

```ts
const container = document.getElementById("container");

if (container) {
    container.innerHTML = "<strong>Hello TypeScript</strong>";
}
```

HTML:

```html
<div id="container"></div>
```

The browser displays the inserted bold text.

Important security rule:

Avoid putting untrusted user input into `innerHTML`. It can create cross-site scripting (XSS) vulnerabilities. Use `textContent` for plain user-provided text.

## 9. Changing CSS Styles

You can change CSS styles using the `style` property.

Example:

```ts
const heading = document.querySelector<HTMLHeadingElement>("h1");

if (heading) {
    heading.style.color = "blue";
    heading.style.backgroundColor = "lightyellow";
    heading.style.fontSize = "30px";
}
```

JavaScript and TypeScript use camelCase CSS property names:

| CSS property | TypeScript property |
|---|---|
| `background-color` | `backgroundColor` |
| `font-size` | `fontSize` |
| `margin-top` | `marginTop` |
| `border-radius` | `borderRadius` |

## 10. Working with CSS Classes

You can add, remove, toggle, and check CSS classes using `classList`.

Example:

```ts
const box = document.querySelector<HTMLDivElement>(".box");

if (box) {
    box.classList.add("active");
    box.classList.remove("hidden");
    box.classList.toggle("highlight");
    console.log(box.classList.contains("active"));
}
```

HTML:

```html
<div class="box">Hello</div>
```

CSS:

```css
.active {
    color: green;
}

.highlight {
    background-color: yellow;
}
```

## 11. Event Handling

An event is an action that happens in the browser.

Examples:

- Clicking a button.
- Typing into an input.
- Submitting a form.
- Moving the mouse.
- Pressing a keyboard key.

Use `addEventListener()` to respond to events.

Example:

```ts
const button = document.querySelector<HTMLButtonElement>("#myButton");

if (button) {
    button.addEventListener("click", () => {
        console.log("Button clicked");
    });
}
```

HTML:

```html
<button id="myButton">Click Me</button>
```

## 12. Common Browser Events

| Event | Description |
|---|---|
| `click` | User clicks an element |
| `input` | Value of an input changes |
| `change` | A control's value is committed or changed |
| `submit` | A form is submitted |
| `mouseover` | Pointer moves over an element |
| `keydown` | A keyboard key is pressed |
| `keyup` | A keyboard key is released |
| `DOMContentLoaded` | HTML document has been parsed |

Example:

```ts
document.addEventListener("DOMContentLoaded", () => {
    console.log("HTML is ready");
});
```

## 13. Working with Input Elements

You can read an input value using its `value` property.

Example:

```ts
const username = document.querySelector<HTMLInputElement>("#username");
const button = document.querySelector<HTMLButtonElement>("#showButton");

if (username && button) {
    button.addEventListener("click", () => {
        console.log(username.value);
    });
}
```

HTML:

```html
<input type="text" id="username">
<button id="showButton">Show Name</button>
```

Important: `value` is a string. Convert it when you need a number.

```ts
const age = Number("21");

console.log(age);
```

## 14. Working with Forms

Forms collect information from users.

Example:

```ts
const form = document.querySelector<HTMLFormElement>("#myForm");

if (form) {
    form.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault();

        console.log("Form submitted");
    });
}
```

`event.preventDefault()` prevents the browser's default form submission behaviour.

This allows you to process the form using TypeScript.

## 15. Form Validation

You can validate user input before processing it.

Example:

```ts
const emailInput = document.querySelector<HTMLInputElement>("#email");

if (emailInput) {
    const email = emailInput.value.trim();

    if (email.length === 0) {
        console.log("Email is required");
    } else if (!email.includes("@")) {
        console.log("Enter a valid email");
    } else {
        console.log("Email accepted");
    }
}
```

This is a simple example. Real applications should use more complete validation rules.

## 16. Creating HTML Elements Dynamically

Use `document.createElement()` to create a new element.

Example:

```ts
const paragraph = document.createElement("p");

paragraph.textContent = "Created using TypeScript";

document.body.appendChild(paragraph);
```

The paragraph is created and added to the webpage.

## 17. Removing HTML Elements

Use `remove()` to remove an element.

Example:

```ts
const message = document.querySelector<HTMLParagraphElement>("#message");

message?.remove();
```

The optional chaining operator prevents an error if the element is not found.

## 18. Event Object

Event listeners can receive an event object containing information about the event.

Example:

```ts
const button = document.querySelector<HTMLButtonElement>("#myButton");

button?.addEventListener("click", (event: MouseEvent) => {
    console.log(event.type);
    console.log(event.target);
});
```

Common event information:

- `event.type`: Event name.
- `event.target`: Element where the event originated.
- `event.currentTarget`: Element whose listener is executing.
- `event.preventDefault()`: Prevents the browser's default action.

`target` is typed as an EventTarget, so it may need a type check or conversion before accessing element-specific properties.

## 19. TypeScript DOM Types

TypeScript provides specific types for HTML elements.

| Type | Used for |
|---|---|
| `HTMLElement` | General HTML element |
| `HTMLDivElement` | div element |
| `HTMLHeadingElement` | h1–h6 elements |
| `HTMLParagraphElement` | p element |
| `HTMLButtonElement` | button element |
| `HTMLInputElement` | input element |
| `HTMLFormElement` | form element |
| `HTMLImageElement` | img element |
| `HTMLAnchorElement` | a element |
| `HTMLSelectElement` | select element |
| `HTMLTextAreaElement` | textarea element |

Example:

```ts
const input = document.querySelector<HTMLInputElement>("#username");

if (input) {
    input.value = "Aditya";
}
```

## 20. Type Assertions in the DOM

Sometimes you know the type of an element returned by a DOM method.

You can use a type assertion:

```ts
const input = document.getElementById("username") as HTMLInputElement;

input.value = "Aditya";
```

Important: A type assertion does not check whether the element exists or whether it is actually an input element at runtime.

Safer approach:

```ts
const element = document.getElementById("username");

if (element instanceof HTMLInputElement) {
    element.value = "Aditya";
}
```

## 21. DOMContentLoaded

The `DOMContentLoaded` event runs after the browser has finished parsing the HTML document.

Example:

```ts
document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector("h1");

    console.log(heading);
});
```

This is useful when your script needs to access elements that appear later in the HTML document.

## 22. Practical Project: Student Greeting App

In this chapter's practical project, you will build a small webpage that:

1. Accepts a student's name.
2. Accepts the student's course.
3. Displays a greeting when the user clicks a button.
4. Validates empty input.
5. Clears the input fields.
6. Displays messages dynamically.

You will use:

- HTML for webpage structure.
- CSS for styling.
- TypeScript for browser interactions.
- DOM methods for selecting and updating elements.
- Event listeners for button clicks.

## 23. Important Points

- DOM means Document Object Model.
- `document` represents the current webpage.
- `getElementById()` selects an element by ID.
- `querySelector()` selects the first matching element.
- `querySelectorAll()` selects all matching elements.
- `textContent` changes text safely.
- `innerHTML` changes HTML markup and must not receive untrusted input.
- `addEventListener()` handles browser events.
- `preventDefault()` prevents default browser behaviour.
- `createElement()` creates HTML elements.
- `remove()` removes elements.
- TypeScript provides specific types for HTML elements.
- Always handle possible null values when selecting elements.

## 24. Practice Tasks

1. Select an h1 element and change its text.
2. Select all paragraph elements and change their color.
3. Create a button click event that displays a message.
4. Read a user's name from an input field.
5. Convert an input value into a number.
6. Validate an email input.
7. Create a new paragraph dynamically.
8. Remove an element using TypeScript.
9. Add and remove CSS classes using `classList`.
10. Build a small student registration form.

## 25. Chapter Summary

In this chapter, you learned:

- DOM fundamentals
- Selecting HTML elements
- Updating text and HTML
- Changing CSS styles
- Working with CSS classes
- Browser event handling
- Input and form handling
- Basic form validation
- Creating and removing elements
- TypeScript DOM types
- Type assertions and null checking
- Building a student greeting application

