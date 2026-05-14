const messages = document.getElementById("messages");
const restartBtn = document.getElementById("restartBtn");
const box = document.querySelectorAll(".box");


let currentPlayer ="X";
let gameOver = false;

messages.innerText = `Player ${currentPlayer}'s turn`;

const winningPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

box.forEach((singleBox)=>{
    singleBox.addEventListener("click",()=>{
        if(gameOver) return;
        if (singleBox.innerText === ""){
            singleBox.innerText = currentPlayer;
            
            
            checkWinner();
            checkDraw();
            if(gameOver) return;
            if (currentPlayer === "X"){
                currentPlayer = "O";
            }
            else{
                currentPlayer = "X";
            }
            messages.innerText = `Player ${currentPlayer}'s turn`;
        }

    });
});




function checkWinner(){
winningPatterns.forEach((pattern)=>{
    const [a,b,c]=pattern;
    if(box[a].innerText == box[b].innerText && box[b].innerText==box[c].innerText  && box[a].innerText !=="" ){
        messages.innerText = `${box[a].innerText} is the Winner!`
        gameOver= true;
        return;
    }
});
}

function checkDraw(){
if(gameOver === false && [...box].every((singleBox) => singleBox.innerText !== "")){
        messages.innerText = "DRAW!";
        gameOver = true ;
        return;;
    }
}


restartBtn.addEventListener("click",()=>{
    box.forEach((singleBox)=>{
        singleBox.innerText ="";
    })
    messages.innerText ="";
    currentPlayer = "X";
    gameOver = false;
    messages.innerText = `Player ${currentPlayer}'s turn`;
})
