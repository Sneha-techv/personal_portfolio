// Button Click Alert
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

function submitForm(event) {
    event.preventDefault();

    document.getElementById("formMessage").innerHTML =
        "Thank you! Your message has been submitted.";
}