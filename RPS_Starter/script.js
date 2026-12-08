
//Get username to work

let playerName = prompt("What Is Your Name")
if(playerName === "" || playerName === null){
    playerName = "Spoiled little kid"
}

// Update player name
document.getElementById("greeting").textContent =
    "Welcome, " + playerName + "!";

document.getElementById("playerLabel").textContent = playerName;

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

    function determineWinner(playerChoice, computerChoice) {
        if (playerChoice === computerChoice) {
            return 'The game is a tie!';
        }

 if(playerChoice === 'CA') {
    if (computerChoice === 'Iron Man') {
        return 'The Player Wins'
    } else {
        return 'The Computer Wins'
    }
 }

 if(playerChoice === 'Iron Man') {
    if(computerChoice === 'Thanos') {
     return 'The Player Wins'
    } else {
        return 'The Computer Wins'
    }
 }
    
 if(playerChoice === 'Thanos') {
    if(computerChoice === 'CA') {
     return 'The Player Wins'
    } else {
        return 'The Computer Wins'
    }
 }
    };
 let result = determineWinner(playerChoice, computerChoice);

console.log(result);
if (result === 'The Player Wins') {
    playerWins++;
} 
else if (result === 'The Computer Wins') {
    computerWins++;
}

document.getElementById('playerScore').textContent = playerWins;
document.getElementById('computerScore').textContent = computerWins;
};


// Update the score


// Display scores
document.getElementById('playerScore').textContent = playerWins;
document.getElementById('computerScore').textContent = computerWins;