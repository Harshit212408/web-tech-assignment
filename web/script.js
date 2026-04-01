function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let course = document.getElementById("course").value.trim();
    let message = document.getElementById("message");

    if(name === "" || email === "" || course === "") {
        message.style.color = "red";
        message.innerHTML = "Please fill all fields.";
        return;
    }

    if(!email.includes("@")) {
        message.style.color = "red";
        message.innerHTML = "Enter a valid email address.";
        return;
    }

    message.style.color = "green";
    message.innerHTML = "Form submitted successfully!";
}