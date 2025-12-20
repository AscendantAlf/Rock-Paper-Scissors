//let playerWins = function (COUNT) {
    
//}

function getComputerChoice() {
    let computerChoice = Math.random();
    if (computerChoice <= 0.33) {
        return "rock";
    }
    else if (computerChoice > 0.33 && computerChoice <= 0.66) {
        return "paper";
    }
    else {return "scissors"}
}

//function above uses math.random() to have the computer
// generate a number between 0 and 1. I used a conditional
// to have the random number be converted to a specific string 
// (to simulate an input choice from the computer) based on its value


//the instructions on the Odin project assignment page asked us
//to put a console.log() of the output, but I removed it (I had
//it working, since it printed out the computer's cnoice
//while you were answering the prompt)

function getHumanChoice() {
    let humanChoice = prompt("Pick Rock, Paper, or Scissors");
    if (humanChoice === "rock" || humanChoice === "Rock") {
        return "rock";
    }
    else if (humanChoice === "paper" || humanChoice === "Paper") {
        return "paper";
    }
    else  {
        return "scissors";
    }
}

//I did almost the same above, instead of math.random(), we can
//just create a string from what the user inputs in the prompt

function playGame() {

let humanScore = 0

let computerScore = 0

//initializing at 0

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log("Tie");
    }
    else if ((humanChoice === "rock" && computerChoice === "scissors") 
        || (humanChoice === "scissors" && computerChoice === "paper")
    || (humanChoice === "paper" && computerChoice === "rock")) {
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