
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
    computerChoice = 'CA';
}else if (randomNumber === 1){
    computerChoice = 'Iron Man'
} else {
    computerChoice= 'Thanos'
}
 console.log("Computers choice: " + computerChoice)


// show choices as images on screen

document.getElementById('playerImg').src = "images/" + playerChoice + ".png"
document.getElementById('computerImg').src = "images/" + computerChoice + ".png"

}


if (playerChoice === computerChoice ) {
    result ="Its a Tie"
}
if (computerChoice === 'CA'&& playerChoice === 'Iron Man') {
    computerWins = computerWins + 1
    document.getElementById('computerScore').textContent = computerWins
}

if (playerChoice === 'Thanos') {
if (computerChoice === 'Iron Man') {
 return 'The Computer Won!'
} else {
    return 'You Win!'
}
}
