// addevent listener to all the buttons and alert message when clicked

// -----method1-----
// var numberOfDrumButtons = document.querySelectorAll(".drum").length;
// addEventListener("click", function() {
//   alert("I got clicked!");
// });

//----method2-----
// document.querySelectorAll("button")[0].addEventListener("click",handleclick);
// document.querySelectorAll("button")[1].addEventListener("click",handleclick);
// document.querySelectorAll("button")[2].addEventListener("click",handleclick);
// document.querySelectorAll("button")[3].addEventListener("click",handleclick);
// document.querySelectorAll("button")[4].addEventListener("click",handleclick);
// document.querySelectorAll("button")[5].addEventListener("click",handleclick);
// document.querySelectorAll("button")[6].addEventListener("click",handleclick);
// function handleclick(){
//     alert("I got clicked")
// }

//--------method3------
var numberOfButtons = document.querySelectorAll("button").length;

for (var i = 0; i < numberOfButtons; i++) {
    document.querySelectorAll("button")[i].addEventListener("click", handleclick);
}

//function handleclick() {
//     // alert("I got clicked");
//     // console.log(this.innerHTML);
//     // this.style.color="white";
// // this.querySelector("span").textContent;
//     // var audio = new Audio('sounds/crash.mp3');
//     // audio.play();
    
    
 //  }



// when click which button  name should be print in console
var numberOfButtons = document.querySelectorAll(".drum").length;

for (var i = 0; i < numberOfButtons; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", handleclick);
}

function handleclick() {

    var binvalue = this.querySelector("span").textContent.trim().toLowerCase();

    // console.log(binvalue);
    
keySound(binvalue);
    
}
document.addEventListener("keydown",function(event){
    // console.log(event);
    keySound(event.key);
});
function keySound(key){
    switch (key) {

        case "w":
            new Audio("sounds/tom-1.mp3").play();
            break;

        case "a":
            new Audio("sounds/tom-2.mp3").play();
            break;

        case "s":
            new Audio("sounds/tom-3.mp3").play();
            break;

        case "d":
            new Audio("sounds/tom-4.mp3").play();
            break;

        case "j":
            new Audio("sounds/snare.mp3").play();
            break;

        case "k":
            new Audio("sounds/crash.mp3").play();
            break;

        case "l":
            new Audio("sounds/kick-bass.mp3").play();
            break;

        default:
            console.log("No Match:", key);
    }
}



