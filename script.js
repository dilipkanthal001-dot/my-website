console.log("Hello from VS Code!");
alert("JS is working!");

/* CHANGE PAGE BACKGROUND COLOUR OF website page without touching
html but via script.js file codes. So, trying to do just that in the
next code of PROJ -001
*/
console.log("Hello from VS Code!");

document.body.style.backgroundColor = "skyblue";
document.body.style.textAlign = "center";

/* SHOW CURRENT DATE AND TIME = NEXT CODE == PROJ. 002 */
console.log("Hello from VS Code!");

let now = new Date();
document.body.innerHTML = "<h1>" + now.toLocaleString() + "</h1>";

// NEXT PROJ -003 for 

function changeColor() {
    document.body.style.backgroundColor = "pink";
    document.getElementById("message").innerText = "You Clicked Me! 🎉";
}