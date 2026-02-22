// Function to handle the output
function displayGreeting() {
    const input = document.getElementById("userInput");
    const output = document.getElementById("outputDisplay");
    
    if (input.value.trim() !== "") {
        output.innerText = "You entered: " + input.value;
        output.style.color = "green";
    } else {
        output.innerText = "Please type something first!";
        output.style.color = "red";
    }
}

// Attach the function to the button click event
document.getElementById("actionBtn").addEventListener("click", displayGreeting);

