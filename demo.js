const outer = document.querySelector(".outer");
const middle = document.querySelector(".middle");
const inner = document.querySelector(".inner");
const stopBtn = document.getElementById("stopBtn");

outer.addEventListener("click", function(){
    console.log("Outer Div Clicked");
});

middle.addEventListener("click", function(){
    console.log("Middle Div Clicked");
});

inner.addEventListener("click", function(){
    console.log("Inner Div Clicked");
});

stopBtn.addEventListener("click", function(event){

    event.stopPropagation();

    console.log("Button Clicked - Event Propagation Stopped");

});