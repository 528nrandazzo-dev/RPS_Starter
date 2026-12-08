
// Get username to work

let playerName = prompt("What Is Your Name");

if (playerName === "" || playerName === null) {
    playerName = "Spoiled little kid";
}

// Check for Doctor Doom
let isDoctorDoom = playerName.trim().toLowerCase() === "doctor doom";

// Update player name
document.getElementById("greeting").textContent =
    "Welcome, " + playerName + "!";

document.getElementById("playerLabel").textContent = playerName;


// Set score (Variables)
let playerWins = 0;
let computerWins = 0;


// Makes game playable
function playRound(playerChoice) {

    // Doctor Doom automatically becomes the player
    if (isDoctorDoom) {
        playerChoice = "Doctor Doom";
    }

    console.log("Player has picked: " + playerChoice);

    // Computer Choice
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "CA";
    } else if (randomNumber === 1) {
        computerChoice = "Iron Man";
    } else {
        computerChoice = "Thanos";
    }

    console.log("Computers choice: " + computerChoice);


    // Show choices as images on screen
    if (isDoctorDoom) {
        document.getElementById("playerImg").src =
            "images/DoctorDoom.png";
    } else {
        document.getElementById("playerImg").src =
            "images/" + playerChoice + ".png";
    }

    document.getElementById("computerImg").src =
        "images/" + computerChoice + ".png";


    // Determine winner
    function determineWinner(playerChoice, computerChoice) {

        // Doctor Doom ALWAYS wins
        if (isDoctorDoom) {
            return "The Player Wins";
        }

        if (playerChoice === computerChoice) {
            return "The game is a tie!";
        }

        if (playerChoice === "CA") {
            if (computerChoice === "Iron Man") {
                return "The Player Wins";
            } else {
                return "The Computer Wins";
            }
        }

        if (playerChoice === "Iron Man") {
            if (computerChoice === "Thanos") {
                return "The Player Wins";
            } else {
                return "The Computer Wins";
            }
        }

        if (playerChoice === "Thanos") {
            if (computerChoice === "CA") {
                return "The Player Wins";
            } else {
                return "The Computer Wins";
            }
        }
    }

    let result = determineWinner(playerChoice, computerChoice);

    console.log(result);

    // Update scores
    if (result === "The Player Wins") {
        playerWins++;
    } else if (result === "The Computer Wins") {
        computerWins++;
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;
}


// Display starting scores
document.getElementById("playerScore").textContent = playerWins;
document.getElementById("computerScore").textContent = computerWins;
