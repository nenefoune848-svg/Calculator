//CALCULATOR PROGRAM


const display =  document.getElementById("Display");

function appendToDisplay(p){
       display.value += p;
}

function clearDisplay(){
        display.value = "";
}

function calculate(){
    try{
display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
       

}