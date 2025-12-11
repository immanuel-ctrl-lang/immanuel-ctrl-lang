const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay() {
    display.value = ""
}

function deleteLastCharacter() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try{
    display.value = eval(display.value)
    }
    catch(error) {
        display.value = 'Error'
    }
}
function calculatePercentage() {
    let currentValue = display.value
    if(currentValue) {
        display.value = (currentValue / 100)
    }
}