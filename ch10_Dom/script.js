

for (let index = 0; index < 100; index++) {
let secondH1 = document.createElement("h1");
secondh1.textContent = "I was created in JavaScript";
document.body.append(secondH1);
secondH1.style.color = "blue"

// let firstH1 = document.getElementById("thefirst");
// firstH1.style.color ="orange"

let firstH1 = document.querySelector(".cirle");
firstH1.style.color = "orange";
firstH1.style.borderColor = "orange"
document.body.appendChild(firstH1);


// let theDiv = document.getElementsByClassName("circle")
// theDiv[0].style.borderColor = "red"
// theDiv[0].style.bordorRaduis = "5px"

}

