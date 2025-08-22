let startbtn = document.getElementById("start");
let startingDiv = document.querySelector(".starting");
let play = document.querySelector(".play")
let playerOne = document.querySelector(".playerOne");
let playerTwo = document.querySelector(".playerTwo");
let cansel = document.getElementById("cansel")

startbtn.addEventListener("click", function () {
    startingDiv.classList.add("none");
    play.classList.remove("none");
    cansel.classList.remove("none")
    window.sessionStorage.clear()
    result.classList.add("none")
})

let playerOneImg = document.querySelectorAll(".playerOne .choices img")

playerOneImg.forEach((e) => {
    e.addEventListener(("click"), function () {
        let choice = e.getAttribute("alt")
        window.sessionStorage.setItem("playerOne", choice)
        playerOne.classList.add("none")
        playerTwo.classList.remove("none")
    })
})

let playerTwoImg = document.querySelectorAll(".playerTwo img")

let result = document.querySelector(".result")

playerTwoImg.forEach((e) => {
    e.addEventListener(("click"), function () {
        let choice = e.getAttribute("alt")
        window.sessionStorage.setItem("playerTwo", choice)
        playerTwo.classList.add("none")
        result.classList.remove("none")

        let choiceOne = window.sessionStorage.getItem("playerOne")
        let choiceTwo = window.sessionStorage.getItem("playerTwo")
        let winner = document.getElementById("winner")

        if (choiceOne === choiceTwo) {
            winner.innerHTML = " IT'S A DRAW"
        } else if ((choiceOne === "rock" && choiceTwo === "paper") ||
            (choiceOne === "paper" && choiceTwo === "scissor") ||
            (choiceOne === "scissor" && choiceTwo === "rock")) {
            winner.innerHTML = "Player 2 WIN 🎉"
        } else {
            winner.innerHTML = "Player 1 WIN 🎉"
        }
    })
})

cansel.addEventListener("click", function () {
    window.location.reload();
})






