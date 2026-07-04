const dropup = document.getElementById("dropup");
const dropdown = document.getElementById("dropdown");
dropdown.style.display = "none"

function handleDropUp() {
    dropup.style.display = "none";
    const frameContainer = document.querySelector(".frame-container");
    frameContainer.style.display = "none";
    dropdown.style.display = "block"
}
dropup.addEventListener("click", handleDropUp);

function handleDropDown() {
    dropup.style.display = "block";
    const frameContainer = document.querySelector(".frame-container");
    frameContainer.style.display = "flex";
    dropdown.style.display = "none"
}
dropdown.addEventListener("click", handleDropDown);



const sidebar = document.getElementById("side-bar");
const cancel = document.getElementById("cancel");
const hamburger = document.getElementById("hamburger");

function hideSidebar() {
    sidebar.style.display = "none"
    cancel.style.display = "none"
}

function showSidebar() {
    cancel.style.display = "block";
    sidebar.style.display = "block";
}

hideSidebar();


const errorText = document.getElementById("error");
const successMessage = document.getElementById("success-message");
errorText.style.color = "yellow";
successMessage.style.display = "none";

const handleSubmit = (e) => {
    e.preventDefault();
    const fullname = e.target.elements.fullname.value;
    const message = e.target.elements.message.value;


    const split_fullname = fullname.split(" ");

    if (split_fullname.length != 2) {
        errorText.textContent = "Please enter your firstname and lastname";
        return;
    }
    if (message.length > 45) {
        errorText.textContent = "Message is too long! Maximum 45 characters allowed.";
        return;
    }
    const details = {
        fullname,
        email: e.target.elements.email.value,
        message
    }
    window.localStorage.setItem("contactFormDetails", JSON.stringify(details));
    
    successMessage.style.display = "block";
    successMessage.style.color = "yellow";

    e.target.reset();

    setTimeout(function removeMsg() {
    successMessage.style.display = "none";}, 10000);

}
        

const form = document.getElementById("form");
form.addEventListener("submit", handleSubmit);
removeMsg();


