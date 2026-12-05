// your code here

const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const yearInput = document.getElementById("year");
const urlHeading = document.getElementById("url");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value;
    const year = yearInput.value;

    const params = new URLSearchParams();

    if (name) {
        params.append("name", name);
    }

    if (year) {
        params.append("year", year);
    }

    const queryString = params.toString();

    let newUrl = "https://localhost:8080/";

    if (queryString) {
        newUrl += "?" + queryString;
    }

    urlHeading.textContent = newUrl;
});