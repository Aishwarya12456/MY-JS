let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");


// to change msg u can access so here u can
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
const genCompChoice=()=>{
    const options = ["rock", "scissors", "paper"];
    const randomidx=Math.floor(Math.random()*3);
    return options[randomidx];
    // rock,paper,scissors
}
const drawGame=()=>{
    // console.log("game was draw");
    msg.innerText="Game is draw play again";
}
const showinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        // console.log("you win!");
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";

    }else{
        compScore++;
        compScorePara.innerText=compScore;
        // console.log("you lose");
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}

const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);

    // generate computer choice-modular
    const computerChoice=genCompChoice();
    // console.log("Computer choice =", computerChoice);
    

    if(userChoice===computerChoice){
        // draw game
        drawGame();
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            // scissors,paper compchoice
            userWin=computerChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            // rock scissors
            userWin=computerChoice==="scissors"?false:true;
        }else{
            // rock,paper
            userWin=computerChoice==="rock"?false:true;
        }
        showinner(userWin,userChoice,computerChoice);
    }


};
choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        console.log("choices was clicked",userChoice);
        playGame(userChoice);

    })
})