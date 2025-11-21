let el = document.querySelector("#date")
el.textContent = new Date().toLocaleDateString();

let displaytime = document.querySelector(".clock");
// console.log(displaytime)

function clock() {
    let date = new Date();
    let hour = date.getHours()
    let minutes = date.getMinutes()
    let seconds = date.getSeconds()

    if (hour < 10) {
        hour = "0" + hour
    }
    if (minutes < 10) {
        minutes = "0" + minutes
    }
    if (seconds < 10) {
        seconds = "0" + seconds
    }


    displaytime.innerText = `${hour}:${minutes}:${seconds}`
}


clock()

setInterval(clock, 1000)
var openMenu = document.querySelector("#openMenu")
var navbar = document.querySelector("#side")

openMenu.addEventListener(
    "click",
    function () {
        navbar.classList.toggle("open")


        openMenu.classList.toggle("fa-bars");
        openMenu.classList.toggle("fa-times");
        openMenu.classList.toggle("rotate");
        openMenu.style.transition = "300ms"
    }
)