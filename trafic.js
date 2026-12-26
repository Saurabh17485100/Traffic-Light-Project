



let first = document.querySelector(".first")
let second = document.querySelector(".second")
let third = document.querySelector(".third")

first.addEventListener("click", function () {
    this.style.backgroundColor = "red"
    second.style.backgroundColor = "white"
    third.style.backgroundColor = "white"

})


second.addEventListener("click", function () {
    this.style.backgroundColor = "yellow"
    first.style.backgroundColor = "white"
    third.style.backgroundColor = "white"

})

third.addEventListener("click", function () {
    this.style.backgroundColor = "green"
    first.style.backgroundColor = "white"
    second.style.backgroundColor = "white"

})
