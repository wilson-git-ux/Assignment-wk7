const heading = document.getElementById("heading");
const paragraphs = document.querySelectorAll("p");
const button = document.getElementById("btn");


console.log(heading);
console.log(paragraphs);
console.log(button);


window.onload = function () {
    heading.textContent = "DOM Manipulation Assignment";
};


button.addEventListener("click", function () {

    const newParagraph = document.createElement("p");

    newParagraph.textContent = "This is a newly added paragraph.";

    document.body.appendChild(newParagraph);

});
