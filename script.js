
function showDetails() {
    let message = document.getElementById("message");

    if (message.textContent === "") {
        message.textContent =
            "Munnar is a beautiful hill station located in Kerala, India.";
    } else {
        message.textContent = "";
    }
}
