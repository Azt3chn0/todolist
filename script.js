const add = document.getElementById("add");
const base = document.getElementById("todobase");
const rem = document.getElementById("rem");

let posy = 30;
let posx = 0;

let inputs = 0;

document.addEventListener("DOMContentLoaded", function() {
    let savedInputCount = localStorage.getItem("inputs");
    let savedFirstText = localStorage.getItem("firstText");
    if(savedInputCount === "1"){
        add.click();
        console.log("savedFirstText");
        base.children[0].value = savedFirstText;
}
    const infinite = setInterval(() => {
        if(inputs === 1){
            localStorage.setItem("firstText", base.children[0].value);
            localStorage.setItem("inputs", inputs);
        }
    }, 100);
});
add.addEventListener("click", function() {
    if(inputs != 16){
    inputs += 1;
    console.log(inputs);
    console.log("this works");
    const input1 = document.createElement("input");
    base.appendChild(input1);
    input1.placeholder = "Task...";
    input1.maxLength = 10;
    input1.style.position = "absolute";
    input1.style.width = "10vh";
    input1.style.height = "5vh";
    input1.style.left = `${posx}%`;
    input1.style.top = `${posy}%`;
    input1.style.border = "2px solid black";
    posy += 15;
    console.log(posy);
    if(posy === 90){
        posy -= 60;
        posx += 25;
    }

    input1.style.fontFamily = "Arial Black";
    input1.style.textShadow = "0 0 2px black";
    }
});
rem.addEventListener("click", function() {
    if (inputs != 0){
        inputs -= 1;
        console.log(inputs);
    
    const lastTask = base.lastElementChild;

    if(posy === 30){
        if(posx > 0){
        posx -= 25;
        posy = 75;
    }
    }
    else{
        posy -= 15;
    }
    if(lastTask){
    lastTask.remove();
    }
    if (inputs === 0) {
            localStorage.removeItem("inputs");
            localStorage.removeItem("firstText");
    }
}
});