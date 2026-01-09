const display = document.getElementById("display");
const btnContainer = document.getElementById("btn-container");

// Event Delegation
btnContainer.addEventListener("click", function(event) {
    const value = event.target.innerText;

    if (!event.target.closest("button")) return;

    if (value === "C") {
        display.value = "";
    } 
    else if (value === "=") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    } 
    else {
        display.value += value;
    }
});