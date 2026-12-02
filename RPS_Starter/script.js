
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







}


