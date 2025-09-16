let choices = document.querySelectorAll(".choice");
let you = document.querySelector(".you-div");
let computer = document.querySelector(".computer-div");
let result = document.querySelector(".result");

function startShake() {
  you.style = "animation: shake 1s linear 3";
  computer.style = "animation: shake 1s linear 3";
}

function stopShake() {
  you.style = "animation: none";
  computer.style = "animation: none";
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    result.classList.remove("draw");
    result.classList.remove("loose");
    result.classList.remove("win");
    result.innerText = "";
    you.innerText = "✊🏻";
    computer.innerText = "✊🏻";
    startShake();
    let userChoice = choice.getAttribute("id");
    let options = ["stone", "paper", "scissor"];
    let compindex = Math.floor(Math.random() * 3);
    let compChoice = options[compindex];
    setTimeout(() => {
      stopShake();
      playGame(userChoice, compChoice);
    }, 3000);
  });
});

function playGame(userChoice, compChoice) {
  if (userChoice === "stone") {
    you.innerText = "✊🏻";
  } else if (userChoice === "paper") {
    you.innerText = "🫱🏻";
  } else {
    you.innerText = "✌🏻";
  }

  if (compChoice === "stone") {
    computer.innerText = "✊🏻";
  } else if (compChoice === "paper") {
    computer.innerText = "🫱🏻";
  } else {
    computer.innerText = "✌🏻";
  }

  if (userChoice === compChoice) {
    result.innerText = "Draw";
    result.classList.add("draw");
    result.classList.remove("win");
    result.classList.add("loose");

    result.style.color = "rgba(17,201,225,0.8)";
    // user wins if:
  } else if (
    (userChoice === "stone" && compChoice === "scissor") ||
    (userChoice === "paper" && compChoice === "stone") ||
    (userChoice === "scissor" && compChoice === "paper")
  ) {
    result.innerText = "You won!!!";
    result.classList.add("win");
    result.classList.remove("loose");
    result.classList.remove("draw");

    // user loose
  } else {
    result.innerText = "Computer wins";
    result.classList.add("loose");
    result.classList.remove("win");
    result.classList.remove("draw");
  }
}
