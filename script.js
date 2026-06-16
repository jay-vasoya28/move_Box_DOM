let main = document.querySelector("main")
let startbtn = document.querySelector(".stbtn")
// let box = document.querySelector(".box")
let time = document.querySelector("#time")
let win = document.querySelector("#score")
let overlay = document.querySelector("#overlay")

let box = document.createElement("div")
box.classList.add("box")

let offbtn = document.createElement("button");
offbtn.classList.add("offbtn")
offbtn.textContent = "Off"

let winboard = document.querySelector("#winboard")

let timeCount = 0;
let score = 0;
let executeTime = 800;
let stopTime = 10000;
let onlyOneclick = true;

let interval;

let randomColor = () => {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`
}


let moveBox = () => {
    onlyOneclick = true

    box.style.backgroundColor = randomColor()
    main.append(box)

    let mainH = main.clientHeight - box.offsetHeight;
    let mainW = main.clientWidth - box.offsetWidth;

    let rY = Math.random() * mainH;
    let rX = Math.random() * mainW;

    box.style.top = `${rY}px`
    box.style.left = `${rX}px`
}

startbtn.addEventListener("click",() => {
    startbtn.replaceWith(offbtn)

    clearInterval(interval)
    interval = setInterval(() => {
        moveBox()

        timeCount++
        time.textContent = `${timeCount}s`
    },executeTime)

    setTimeout(() => {
        clearInterval(interval)
    },stopTime)

    setTimeout(() => {
        overlay.style.display = "flex";
    },stopTime + 1000)

    setTimeout(() => {
        timeCount = 0;
        score = 0;
        overlay.style.display = "none";
        time.textContent = timeCount;
        win.textContent = score
        box.remove()
        offbtn.replaceWith(startbtn)
    },stopTime + 3000)
})

box.addEventListener("click", () => {
    if(onlyOneclick){
        score++
        win.textContent = score
        winboard.textContent = score
        onlyOneclick = false
    }
})