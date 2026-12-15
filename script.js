
const form = document.getElementById("studentForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value
    };

    console.log("Student Details:", student);

    message.textContent = "Registration successful!";

    form.reset();
});
