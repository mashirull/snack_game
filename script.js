

const gameBoard = document.querySelector(".game-board");
const modal = document.querySelector(".modal")
const play = document.querySelector(".play");
const gameOver = document.querySelector(".game-over")
const welcome = document.querySelector(".welcome")
const playAgain = document.querySelector(".play-again")
const score = document.querySelector(".score")
const High_score_Element = document.querySelector(".High_score")

const block_height = 30;
const block_width = 30;

const cols = Math.floor(gameBoard.clientWidth / block_width);
const rows = Math.floor(gameBoard.clientHeight / block_height)



const blocks = [];
let snack = [
    { x: 2, y: 4 },
    { x: 3, y: 4 },
    { x: 4, y: 4 }
];
let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
}

let currentScore = 0
let highScore = localStorage.getItem("high-score") ? localStorage.getItem("high-score") : 0



High_score_Element.innerText = highScore



let direction = "right"


for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        const block = document.createElement("div")
        block.classList.add("block")
        gameBoard.appendChild(block);
        // block.innerText = `${r}-${c}`
        blocks[`${r}-${c}`] = block
    }
}

function renderFood() {

    blocks[`${food.x}-${food.y}`].classList.add("food")
}

renderFood()


function renderSnack() {

    snack.forEach((block) => {
        blocks[`${block.x}-${block.y}`].classList.add("fill")
        
    })
    // blocks[`${snack[0].x}-${snack[0].y}`].innerText = "H"
}

let intervalId = null

// renderSnack();


addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        if(direction != "down"){
            direction = "up"
        }
    }
    else if (e.key === "ArrowDown") {
        if(direction != "up"){
            direction = "down"
        }
    }
    else if (e.key === "ArrowLeft") {
        if(direction != "right"){
            direction = "left"
        }
    }
    else if (e.key === "ArrowRight") {
        if(direction != "left"){
            direction = "right"
        }
    }
})

addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        if (intervalId) {
            clearInterval(intervalId)
            intervalId = null
        } else {
            GameStart()
        }

    }
})

function GameStart() {

    intervalId = setInterval(() => {
        let head = null;
        if (direction === "down") {
            head = { x: snack[0].x + 1, y: snack[0].y }
        }
        else if (direction === "up") {
            head = { x: snack[0].x - 1, y: snack[0].y }
        }
        else if (direction === "left") {
            head = { x: snack[0].x, y: snack[0].y - 1 }
        }
        else if (direction === "right") {
            head = { x: snack[0].x, y: snack[0].y + 1 }
        }

        snack.forEach((block) => {
            blocks[`${block.x}-${block.y}`].classList.remove("fill")
        })
        snack.unshift(head);
        snack.pop()
        // game over
        if (head.y < 0 || head.y >= cols || head.x < 0 || head.x >= rows) {
            modal.style.display = "flex"
            gameOver.style.display = "flex"
            welcome.style.display = "none"
            blocks[`${food.x}-${food.y}`].classList.remove("food")
            // snack = []
            // food = {}
            clearInterval(intervalId)
            intervalId = null
            // renderSnack()
            // console.log(food)
            High_score_Element.innerText = highScore
            
        }

        // eating the food by snack
        if (head.x === food.x && head.y === food.y) {
            
            blocks[`${food.x}-${food.y}`].classList.remove("food")
            snack.unshift(head)
            food = {
                x: Math.floor(Math.random() * rows),
                y: Math.floor(Math.random() * cols)
            }
            renderFood();
            
            
            currentScore += 5
            score.innerText  = currentScore
            highScore = localStorage.getItem("high-score")
            if(currentScore > highScore){
                highScore = currentScore
                localStorage.setItem("high-score", highScore)
            }

            

        }
        renderSnack();
    }, 300)



}

play.addEventListener("click", () => {
    modal.style.display = "none"
    renderFood()
    renderSnack()
    GameStart();
})

playAgain.addEventListener("click", () => {
    modal.style.display = "none"

    snack = [
        { x: 2, y: 4 },
        { x: 3, y: 4 },
        { x: 4, y: 4 }
    ]
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    }
    renderFood()
    renderSnack();
    GameStart();

    currentScore = 0
    score.innerText  = currentScore
    direction = "right"
})



