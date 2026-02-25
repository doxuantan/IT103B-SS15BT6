const tangChu = document.getElementById("tang")
console.log(tangChu);
const giamChu = document.getElementById("giam")
console.log(giamChu)
const textP = document.getElementById("text")
console.log(textP);

let size = 16;
textP.style.fontSize = size + "px"

tangChu.addEventListener("click", ()=>{
    size += 2;
    textP.style.fontSize = size + "px"
})
giamChu.addEventListener("click", ()=>{
    size -= 2;
    textP.style.fontSize = size + "px"
})  