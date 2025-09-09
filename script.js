document.addEventListener('DOMContentLoaded', function() {


    const gameArena = document.getElementById('game-arena');

    const areaSize = 600; // 600x600 pixels
    const cellSize = 20; // each cell is 20x20 pixels
    let score = 0;
    let gameStarted = false;
    let food={ x: 300, y: 400 };// Initial food position
    let snake = [{ x: 160, y: 200 }, { x: 140, y: 200 }, { x: 120, y: 200 }]; // Initial snake position
    let dx=20; // Initial movement in x direction
    let dy=0;  // Initial movement in y direction
    let intervalId;
    let gameSpeed = 250; // Game speed in milliseconds

    function getRandomFoodPosition() {
        let newX, newY;

        do {
            newX = Math.floor(Math.random() * (areaSize / cellSize)) * cellSize;
            newY = Math.floor(Math.random() * (areaSize / cellSize)) * cellSize;

        }while(snake.some(snakeCell => snakeCell.x === newX && snakeCell.y === newY));

        return { x: newX, y: newY };

    }

    function updateSnakePosition() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        snake.unshift(head);// Add new head to the snake
        // Check for food collision
        if(head.x === food.x && head.y === food.y){
            score += 10;
            if(gameSpeed > 100){
                gameSpeed -= 10; // Increase speed
                clearInterval(intervalId);
                gameLoop();
            }

            // Generate new food position
            food = getRandomFoodPosition();

        }else{
            snake.pop(); // Remove the tail if no food eaten
        }
    }

    function changeDirection(e) {
        if(e.key === 'ArrowUp' && dy === 0){
            dx = 0;
            dy = -cellSize;
        }
        else if(e.key === 'ArrowDown' && dy === 0){
            dx = 0;
            dy = cellSize;
        }
        else if(e.key === 'ArrowLeft' && dx === 0){
            dx = -cellSize;
            dy = 0;
        }
        else if(e.key === 'ArrowRight' && dx === 0){
            dx = cellSize;
            dy = 0;
        }
    }

    function drawDiv(x, y, className) {
        const divElement = document.createElement('div');
        divElement.classList.add(className);
        divElement.style.left = `${x}px`;
        divElement.style.top = `${y}px`;
        return divElement;
    }

    function drawFoodAndSnake() {
        gameArena.innerHTML = ''; // Clear previous drawings

        // Draw Food
        const foodElement = drawDiv(food.x, food.y, 'food');
        gameArena.appendChild(foodElement);
        // Draw Snake
        snake.forEach(snakeCell => {
            const snakeElement = drawDiv(snakeCell.x, snakeCell.y, 'snake');
            gameArena.appendChild(snakeElement);
        });
    }

    function isGameOver() {



        //wall collision check
       const hitLeftWall=snake[0].x < 0;//left wall
       const hitRightWall=snake[0].x >= areaSize-cellSize;//right wall
       const hitTopWall=snake[0].y < 0;//top wall
       const hitBottomWall=snake[0].y >= areaSize-cellSize;//bottom wall




       //self collision check
       let hitSelf=false;
       for(let i=1;i<snake.length;i++){
           if(snake[i].x===snake[0].x && snake[i].y===snake[0].y){
               hitSelf=true;
               break;
           }
       }


       return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall || hitSelf;
    }

    function gameLoop() {
        intervalId = setInterval(() => {
            if(isGameOver()){
                clearInterval(intervalId);
                alert(`Game Over! Your score: ${score}`);
                gameStarted = false;
                return;
            }

            updateSnakePosition();
            drawFoodAndSnake();
            drawScoreBoard();
        }, gameSpeed);
    }

    function drawScoreBoard() {
        const scoreBoard = document.getElementById('score-board');
        scoreBoard.textContent = `Score: ${score}`;
    }

    function runGame() {
        if(!gameStarted){
            gameStarted = true;
            document.addEventListener('keydown', changeDirection);
            gameLoop(); 
        }
    }

    function initialGame() {
        const scoreBoard = document.createElement('div');
        scoreBoard.id = 'score-board';
        document.body.insertBefore(scoreBoard, gameArena);


        // Create Start Button
        const startButton = document.createElement('button');
        startButton.textContent = 'Start Game';
        startButton.classList.add('start-button');

        // Start Game on button click
        startButton.addEventListener('click', function() {
                startButton.style.display = 'none';

                runGame();
            });

        document.body.appendChild(startButton);
    }

    initialGame();

});