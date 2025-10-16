let hexColor = document.getElementById("hex-code");
let rgbColor = document.getElementById("rgb-code");
// let colorName = document.getElementById("color-name");
let button = document.querySelector(".btn");
const changeColor = () => {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    const rgb = `rgb(${r},${g},${b})` 
    // const hexNum = Math.floor(Math.random() * 16777125);
    const hexCode = "#" + r.toString(16).padStart(2,'0')+g.toString(16).padStart(2,'0')+b.toString(16).padStart(2,'0');
    document.body.style.backgroundColor = hexCode;
    hexColor.textContent = hexCode;
    rgbColor.textContent = rgb;  
};
button.addEventListener("click", changeColor,);
changeColor();