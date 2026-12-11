
// GET PLAYER NAME
let playerName = prompt("What Is Your Name?");

if (playerName === null || playerName.trim() === "") {
    playerName = "Spoiled little kid";
}

let normalizedName = playerName.trim().toLowerCase();

// UPDATE GREETING
document.getElementById("greeting").textContent =
    "WELCOME, " + playerName + "!";

document.getElementById("playerLabel").textContent = playerName;

document.querySelector(".player-side .fighter-name").textContent =
    playerName;

// UNLOCK DOCTOR DOOM
document.getElementById("doomBtn").hidden =
    normalizedName !== "doctor doom";


// GAME VARIABLES
let playerWins = 0;
let computerWins = 0;
let gameOver = false;
let animationLocked = false;
let animationTimer;

const buttons = document.querySelectorAll(
    "#CAbtn, #IMbtn, #THbtn, #doomBtn"
);

const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");
const arena = document.getElementById("battleArena");


// COMPUTER RANDOM CHOICE
function getComputerChoice() {
    let choices = ["CA", "Iron Man", "Thanos"];

    return choices[Math.floor(Math.random() * choices.length)];
}


// DETERMINE WINNER
function determineWinner(playerChoice, computerChoice) {

    if (playerChoice === "Doctor Doom") {
        return "player";
    }

    if (playerChoice === computerChoice) {
        return "tie";
    }

    if (
        (playerChoice === "CA" && computerChoice === "Iron Man") ||
        (playerChoice === "Iron Man" && computerChoice === "Thanos") ||
        (playerChoice === "Thanos" && computerChoice === "CA")
    ) {
        return "player";
    }

    return "computer";
}


// PLAY ROUND
function playRound(playerChoice) {

    if (gameOver || animationLocked) return;

    if (
        playerChoice === "Doctor Doom" &&
        normalizedName !== "doctor doom"
    ) return;

    // LOCK BUTTONS
    animationLocked = true;

    buttons.forEach(button => button.disabled = true);

    clearTimeout(animationTimer);

    animationTimer = setTimeout(() => {
        animationLocked = false;
        buttons.forEach(button => button.disabled = gameOver);
    }, 3400);

    // COMPUTER ALWAYS PICKS A FIGHTER
    let computerChoice = getComputerChoice();

    // RESET OLD IMAGES TO RESTART ANIMATIONS
    playerImage.setAttribute("src", "images/mystery.svg");
    computerImage.setAttribute("src", "images/mystery.svg");

    void arena.offsetWidth;

    // SET PLAYER IMAGE
    if (playerChoice === "Doctor Doom") {
        playerImage.setAttribute("src", "Doctor Doom.png");
    } else {
        playerImage.setAttribute("src", "images/" + playerChoice + ".png");
    }

    // SET COMPUTER IMAGE
    computerImage.setAttribute(
        "src",
        "images/" + computerChoice + ".png"
    );

    // RESTART CSS ANIMATIONS
    void arena.offsetWidth;

    console.log("Player picked:", playerChoice);
    console.log("Computer picked:", computerChoice);

    // CHECK WINNER
    let result = determineWinner(playerChoice, computerChoice);

    console.log("Winner:", result);

    // UPDATE SCORE
    let resultText = document.getElementById("roundResult");

    if (result === "player") {
        playerWins++;
        resultText.textContent = playerName + " WINS THE ROUND!";
    } else if (result === "computer") {
        computerWins++;
        resultText.textContent = "COMPUTER WINS THE ROUND!";
    } else {
        resultText.textContent = "IT'S A TIE!";
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;

    // CHECK BEST OF THREE
    if (playerWins >= 2 || computerWins >= 2) {
        gameOver = true;

        // Show final winner after animation
        setTimeout(() => {
            document.getElementById("winBanner").style.display = "block";

            document.getElementById("winMessage").textContent =
                playerWins >= 2
                ? playerName + " WINS THE SERIES!"
                : "COMPUTER WINS THE SERIES!";

            buttons.forEach(button => button.disabled = true);
        }, 3400);
    }
}


// RESET GAME
function resetGame() {

    clearTimeout(animationTimer);

    playerWins = 0;
    computerWins = 0;
    gameOver = false;
    animationLocked = false;

    document.getElementById("playerScore").textContent = "0";
    document.getElementById("computerScore").textContent = "0";

    playerImage.setAttribute("src", "images/mystery.svg");
    computerImage.setAttribute("src", "images/mystery.svg");

    void arena.offsetWidth;

    document.getElementById("roundResult").textContent =
        "WAITING FOR BATTLE...";

    document.getElementById("winBanner").style.display = "none";

    buttons.forEach(button => button.disabled = false);
}
