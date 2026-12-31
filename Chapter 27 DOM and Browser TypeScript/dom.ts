// 1. Select HTML Elements

const studentForm = document.querySelector<HTMLFormElement>(
    "#studentForm"
);

const studentName = document.querySelector<HTMLInputElement>(
    "#studentName"
);

const course = document.querySelector<HTMLSelectElement>(
    "#course"
);

const message = document.querySelector<HTMLParagraphElement>(
    "#message"
);


// 2. Check Whether Elements Exist

if (studentForm && studentName && course && message) {

    // 3. Handle Form Submission

    studentForm.addEventListener("submit", (event: SubmitEvent) => {

        // Prevent Default Form Submission
        event.preventDefault();


        // 4. Get Input Values

        const name = studentName.value.trim();
        const selectedCourse = course.value;


        // 5. Validate Student Name

        if (name.length === 0) {
            message.textContent = "Please enter your name.";
            message.className = "error";
            return;
        }


        // 6. Validate Course

        if (selectedCourse.length === 0) {
            message.textContent = "Please select a course.";
            message.className = "error";
            return;
        }


        // 7. Display Greeting

        message.textContent =
            `Hello ${name}! Welcome to ${selectedCourse}.`;

        message.className = "success";


        // 8. Clear Form Fields

        studentForm.reset();

    });

}


// 9. Select All Paragraph Elements

const paragraphs = document.querySelectorAll<HTMLParagraphElement>(
    "p"
);

console.log("Total paragraphs:", paragraphs.length);


// 10. Display Browser Information

console.log("Page title:", document.title);
console.log("Browser URL:", window.location.href);