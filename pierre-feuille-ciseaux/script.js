
let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const names = {
    rock: "Pierre ✊",
    paper: "Feuille ✋",
    scissors: "Ciseaux ✌️"
};

const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");
const resultElement = document.getElementById("result");
const historyList = document.getElementById("historyList");

let gameFinished = false;

// Jouer une manche
function playGame(playerChoice) {

    if (gameFinished) {
        return;
    }

    // Choix aléatoire de l'ordinateur
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomIndex];

    document.getElementById("playerChoice").textContent =
        "Votre choix : " + names[playerChoice];

    document.getElementById("computerChoice").textContent =
        "Choix de l'ordinateur : " + names[computerChoice];

    let message;

    // Déterminer le gagnant
    if (playerChoice === computerChoice) {
        message = "Égalité ! 🤝";
    }

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        message = "Vous avez gagné ! 🎉";
    }

    else {
        computerScore++;
        message = "L'ordinateur a gagné ! 😢";
    }

    // Mettre à jour les scores
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

    resultElement.textContent = message;

    // Ajouter à l'historique
    const li = document.createElement("li");

    li.textContent =
        names[playerChoice] + " VS " +
        names[computerChoice] + " : " + message;

    historyList.prepend(li);

    // Vérifier si quelqu'un a atteint 5 points
    if (playerScore === 5 || computerScore === 5) {
        gameFinished = true;

        if (playerScore === 5) {
            resultElement.textContent = "🏆 Félicitations ! Vous avez gagné le jeu !";
        } else {
            resultElement.textContent = "L'ordinateur remporte la partie ! 🤖";
        }
    }
}

// Événements des boutons
const choiceButtons = document.querySelectorAll(".choice");

choiceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        playGame(button.dataset.choice);
    });
});

// Réinitialiser le jeu
document.getElementById("resetBtn").addEventListener("click", function () {
    playerScore = 0;
    computerScore = 0;
    gameFinished = false;

    playerScoreElement.textContent = 0;
    computerScoreElement.textContent = 0;

    resultElement.textContent = "Que le meilleur gagne !";

    document.getElementById("playerChoice").textContent =
        "Votre choix : ?";

    document.getElementById("computerChoice").textContent =
        "Choix de l'ordinateur : ?";

    historyList.innerHTML = "";
});
