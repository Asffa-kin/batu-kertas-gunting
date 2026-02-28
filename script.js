function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber < 0.33) {
        return "batu";
    }else if (randomNumber < 0.66) {
        return "gunting";
    }else {
        return "kertas";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("apa pilihanmu batu/gunting/kertas ?");
    return humanChoice.toLowerCase();
}

let humanSkor = 0;
let computerSkor = 0;

function playRound(human, computer) {
    if (human === computer) {
        console.log("Seri!")
    }else if (
        (human === "batu" && computer === "gunting") || 
        (human === "gunting" && computer === "kertas") ||
        (human === "kertas" && computer === "batu")
    ) {
        humanSkor++;
        console.log("You win!", human + " beats " + computer);
    }else {
        computerSkor++;
        console.log("You Lose!", computer + " beats " + human);
    }

    console.log("skor Human:", humanSkor);
    console.log("skor Computer:", computerSkor);
}

for (let i = 1; i <= 5; i++) {
    const human = getHumanChoice();
    const computer = getComputerChoice();

    playRound(human, computer);
}

if (humanSkor === computerSkor) {
    console.log("Draw!!!")
}else if (humanSkor > computerSkor) {
    console.log("You Win!!!")
}else {
    console.log("You Lose!!!")
}