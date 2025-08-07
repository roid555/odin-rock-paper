function getComputerChoise() {
  let num = Math.floor(Math.random() * 3 + 1);
  return numToChoise(num);
}

function getHumanChoise() {
  let num = prompt(
    "What's your pick? Enter a number between 1 to 3  \n 1. Rock\n2. Paper\n3. Scissors "
  );
  num = Number.parseFloat(num);
  if (!Number.isInteger(num) || num > 3 || num < 1) {
    prompt("Not a valid option. try again.");
    return getHumanChoise();
  }
  return numToChoise(num);
}

function numToChoise(num) {
  let choise = "";
  switch (num) {
    case 1: {
      choise = "rock";
      break;
    }
    case 2: {
      choise = "paper";
      break;
    }
    case 3: {
      choise = "scissors";
      break;
    }
  }
  return choise;
}

function isWinning(firstChoise, secondCoise) {
  if (firstChoise == secondCoise) return -1;
  if (firstChoise == "rock") {
    if (secondCoise == "paper") return 0;
    return 1;
  }
  if (firstChoise == "paper") {
    if (secondCoise == "scissors") return 0;
    return 1;
  }
  if (secondCoise == "rock") return 0;
  return 1;
}

function playRound(cChoise, hChoise) {
  let winner = isWinning(cChoise, hChoise);
  switch (winner) {
    case -1:
      console.log("Its a tie!");
      break;
    case 0:
      console.log("you win!! " + hChoise + " beat " + cChoise);
      break;
    case 1:
      console.log("you lost the round. " + cChoise + " beat " + hChoise);
      break;
  }
  return winner;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  for (let i = 0; i < 5; i++) {
    let cChoise = getComputerChoise();
    let hChoise = getHumanChoise();
    console.log("Computer choise: " + cChoise + ", Human choise: " + hChoise);
    let score = playRound(cChoise, hChoise);
    if (score == 1) computerScore++;
    else if (score == 0) humanScore++;

    console.log(
      "score update, your score: " +
        humanScore +
        ", computer score: " +
        computerScore
    );
  }
}
playGame();
