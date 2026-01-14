var screen = document.getElementById("screen");

function btnClicked(value){
    screen.value += value
}

function clearScreen(){
    screen.value = "";
}

function findResult(){
    res =eval(screen.value)
    screen.value = res;
}