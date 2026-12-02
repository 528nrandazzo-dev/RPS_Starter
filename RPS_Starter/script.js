
//Get username to work

let playerName = prompt("What Is Your Name")
if(playerName === "" || playerName === null){
    playerName = "Spoiled little kid"
}


document.getElementById('greeting').textContent = "Welcome, " + playerName + "!"
document.getElementById('playerLabel').textContent = playerName


// set score (Variables)
 let playerWins = 0
 let computerWins = 0

 // Makes game gameable
function playRound(playerChoice){
    console.log("Player has picked: " + playerChoice)


// Computer Choice
let randomNumber = Math.floor(Math.random() * 3)
let computerChoice 
if (randomNumber === 0){
    computerChoice = 'rock';
}else if (randomNumber === 1){
    computerChoice = 'paper'
} else {
    computerChoice= 'scissors'
}
 console.log("Computers choice: " + computerChoice)


// show choices as images on screen

document.getElementById('playerImg').src = "images/" + playerChoice + ".svg"
document.getElementById('computerImg').src = "images/" + computerChoice + ".svg"

}


