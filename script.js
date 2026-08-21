const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");

const originalHeadingText = mainHeading.textContent;
const originalBodyBg = ""; 

console.log("Script loaded successfully. All elements initialized.");


const handleGreetingClick = () => {
    const name = nameInput.value.trim();
    
    if (name === "") {
        messageArea.textContent = "Please enter a name before clicking the button.";
        messageArea.style.color = "#e74c3c";
    } else {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = "Greeting successfully updated!";
        messageArea.style.color = "#27ae60";
        console.log(`Greeting displayed for: ${name}`);
    }
};

const handleBackgroundClick = () => {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    document.body.style.backgroundColor = randomColor;
    
    messageArea.textContent = `Background color changed to ${randomColor}!`;
    messageArea.style.color = "#2980b9";
    console.log(`Background color changed to: ${randomColor}`);
};

const handleResetClick = () => {
    mainHeading.textContent = originalHeadingText;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBodyBg;
    messageArea.textContent = "";
    console.log("Webpage restored to its original state.");
};

const handleInputChange = (event) => {
    const currentText = event.target.value;
    if (currentText.trim() === "") {
        messageArea.textContent = "";
    } else {
        messageArea.textContent = `Currently typing: ${currentText}`;
        messageArea.style.color = "#555";
    }
};

const handleGreetingMouseover = () => {
    console.log("The mouse is over the greeting button.");
};

const handleBackgroundMouseover = () => {
    console.log("The mouse is over the background button.");
};

const handleResetMouseover = () => {
    console.log("The mouse is over the reset button.");
};


greetingButton.addEventListener("click", handleGreetingClick);

backgroundButton.addEventListener("click", handleBackgroundClick);

resetButton.addEventListener("click", handleResetClick);

nameInput.addEventListener("input", handleInputChange);

greetingButton.addEventListener("mouseover", handleGreetingMouseover);
backgroundButton.addEventListener("mouseover", handleBackgroundMouseover);
resetButton.addEventListener("mouseover", handleResetMouseover);