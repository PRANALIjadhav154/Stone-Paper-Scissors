function playGame(userChoice) {
  const choices = ["stone", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById("user-choice").innerText = "Your Choice: " + userChoice;
  document.getElementById("computer-choice").innerText = "Computer's Choice: " + computerChoice;

  let winner = "";

  if (userChoice === computerChoice) {
    winner = "It's a Draw 🤝";
  } else if (
    (userChoice === "stone" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "stone") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    winner = "You Win 🎉";
  } else {
    winner = "Computer Wins 💻";
  }

  document.getElementById("winner").innerText = "Winner: " + winner;
}

function resetGame() {
  document.getElementById("user-choice").innerText = "Your Choice: -";
  document.getElementById("computer-choice").innerText = "Computer's Choice: -";
  document.getElementById("winner").innerText = "Winner: -";
}
