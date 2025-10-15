// Initialize scores
let userScore = 0;
let computerScore = 0;
let drawScore = 0;
let message = "";

/* Utility function to update score display */
function updateScoreboard(message) {
    document.getElementById("user-score").innerText = `WINS: ${userScore}`;
    document.getElementById("computer-score").innerText = `LOSSES: ${computerScore}`;
    document.getElementById("draw-score").innerText = `DRAWS: ${drawScore}`;
    document.getElementById("final-result").innerText = message;
}
// Functionality for ROCK button
document.getElementById("rock").addEventListener("click", function(){
    const rock_val = 1;

    /* Get a random number between 1 and 3 */
    const min = 1;
    const max = 3;
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    
    if (randomNumber === rock_val) {
        drawScore++;
        message = "You: ✊ Computer: ✊ It's a tie!";
    } else if (randomNumber === 2) {
        computerScore++;
        message = "You: ✊ Computer: 🖐 You lose!";
    } else {
        userScore++;
        message = "You: ✊ Computer: ✌️ You win!";
    }

    updateScoreboard(message);

});

// Functionality for PAPER button
document.getElementById("paper").addEventListener("click", function(){
    const paper_val = 2;

    /* Get a random number between 1 and 3 */
    const min = 1;
    const max = 3;
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    if (randomNumber === paper_val) {
        drawScore++;
        message = "You: 🖐 Computer: 🖐 It's a tie!";
    } else if (randomNumber === 3) {
        computerScore++;
        message = "You: 🖐 Computer: ✌️ You lose!";
    } else {
        userScore++;
        message = "You: 🖐 Computer: ✊ You win!";
    }

    updateScoreboard(message);

});

// Functionality for SCISSORS button
document.getElementById("scissors").addEventListener("click", function(){
    const scissors_val = 3;

    /* Get a random number between 1 and 3 */
    const min = 1;
    const max = 3;
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    if (randomNumber === scissors_val) {
        drawScore++;
        message = "You: ✌️Computer: ✌️ It's a tie!";
    } else if (randomNumber === 1) {
        computerScore++;
        message = "You: ✌️Computer: ✊ You lose!";
    } else {
        userScore++;
        message = "You: ✌️Computer: 🖐 You win!";
    }

    updateScoreboard(message);
});

// Resets game
document.getElementById("reset").addEventListener("click", function(){
    if (userScore == 0 & computerScore == 0 & drawScore == 0) {
        message = "Game has already been reset 😡";
        updateScoreboard(message);
    }else{
        userScore = 0;
        computerScore = 0;
        drawScore = 0;  
        
        message = "Game has reset 😁";
        updateScoreboard(message);
    }
});