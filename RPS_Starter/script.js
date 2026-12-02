
//Get username to work

let playerName = prompt("What Is Your Name")
if(playerName === "" || playerName === null){
    playerName = "Spoiled little kid"
}


document.getElementById('greeting').textContent = "Welcome, " + playerName + "!"
document.getElementById('playerLabel').textContent = playerName


