let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user");
const compScorePara = document.querySelector("#comp-score");

const genComputerChoice = () => {
    const options = ["rock", "scissors", "paper"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};

const drawGame = () => {
    msg.innerText = "Game is a draw, play again";
    msg.style.backgroundColor = "gray";
};

const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lose! ${computerChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    const computerChoice = genComputerChoice();

    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin;

        if (userChoice === "rock") {
            userWin = computerChoice !== "paper";
        } else if (userChoice === "paper") {
            userWin = computerChoice !== "scissors";
        } else {
            userWin = computerChoice !== "rock";
        }

        showWinner(userWin, userChoice, computerChoice);
    }
};

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        playGame(choice.id);
    });
});
