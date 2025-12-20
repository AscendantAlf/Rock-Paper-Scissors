//let playerWins = function (COUNT) {
    
//}

function getComputerChoice() {
    let computerChoice = Math.random();
    if (computerChoice <= 0.33) {
        return "Rock";
    }
    else if (computerChoice > 0.33 && computerChoice <= 0.66) {
        return "Paper";
    }
    else {return "Scissors"}
}

//function above uses math.random() to have the computer
// generate a number between 0 and 1. I used a conditional
// to have the random number be converted to a specific string 
// (to simulate an input choice from the computer) based on its value

console.log(getComputerChoice);

function getHumanChoice() {
    let humanChoice = prompt("Pick Rock, Paper, or Scissors");
    if (humanChoice === "rock" || humanChoice === "Rock") {
        return "Rock";
    }
    else if (humanChoice === "paper" || humanChoice === "Paper") {
        return "Paper";
    }
    else  {
        return "Scissors";
    }
}

console.log(getHumanChoice);

//I did almost the same above, instead of math.random(), we can
//just create a string from what the user inputs in the prompt

function playGame() {

let humanScore = 0

let computerScore = 0

//initializing at 0

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log("Tie");
        return;
    }
    else if ((humanChoice === "Rock" && computerChoice === "Scissors") 
        || (humanChoice === "Scissors" && computerChoice === "Paper")
    || (humanChoice === "Paper" && computerChoice === "Rock")) {
        humanScore++;
        console.log(`Humans win. Your ${humanChoice} beats the computer's ${computerChoice}`);
}
    else {computerScore++;
        console.log(`Computer Wins. Their ${computerChoice} beats your ${humanChoice}`);
}
}
    for (let i = 0; i < 5; i++) {
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

console.log(`Final Score - Player: ${humanScore}, Computer: ${computerScore}`);
    if (humanScore > computerScore) {
        console.log("HUMANS WIN AGAIN");
    } else if (humanScore < computerScore) {
        console.log("YOU BLEW IT!");
    } else {console.log("IT'S A TIE. WE'LL GET EM NEXT TIME!");}
}

playGame();