
//Get username to work

let playerName = prompt("What Is Your Name")
if(playerName === "" || playerName === null){
    playerName = "Spoiled little kid"
}
if (playerName.trim().toLowerCase() === "doctor doom") {

    // Prevent the Easter egg from repeating after reload
    sessionStorage.setItem("doomEasterEggPlayed", "yes");

    // Turn on green glitch
    document.body.classList.add("doctor-doom-glitch");

    // Create crash screen
    let doomScreen = document.createElement("div");
    doomScreen.className = "doom-crash-screen";

    let doomTitle = document.createElement("h1");
    doomTitle.textContent = "SYSTEM FAILURE";

    let doomMessage = document.createElement("p");
    doomMessage.textContent = "DOCTOR DOOM HAS TAKEN CONTROL";

    let doomButton = document.createElement("button");
    doomButton.textContent = "RESTORE SYSTEM";

    doomScreen.appendChild(doomTitle);
    doomScreen.appendChild(doomMessage);
    doomScreen.appendChild(doomButton);

    document.body.appendChild(doomScreen);

    // Start YouTube sound when button is clicked
    doomButton.addEventListener("click", function() {

        doomButton.remove();

        let doomAudio = document.createElement("iframe");

        doomAudio.width = "560";
        doomAudio.height = "315";

        doomAudio.src =
            "https://www.youtube.com/embed/rgfhbZiBOOo?autoplay=1&controls=0&playsinline=1";

        doomAudio.title = "YouTube video player";

        doomAudio.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        doomAudio.referrerPolicy =
            "strict-origin-when-cross-origin";

        doomAudio.allowFullscreen = true;

        doomScreen.appendChild(doomAudio);

        // Completely restart the website after 5 seconds
        setTimeout(function() {
            sessionStorage.removeItem("doomEasterEggPlayed");
            window.location.reload();
        }, 5000);

    });

} else {
    sessionStorage.removeItem("doomEasterEggPlayed");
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

}





