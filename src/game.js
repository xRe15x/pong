import Player from "./player.js";
import Ball from "./ball.js";

function game(dt, totalScore = 10) {
    const canvas = document.getElementById("game"); // Get canvas for logic purposes only
    const canvasSize = {x: canvas.width, y: canvas.height};

    // Players
    const p1 = Player(30, canvasSize.y); // User
    const p2 = null; // AI -> Player(canvasSize.x - 30);

    // Ball
    const ball = Ball({x: canvasSize.x / 2, y: canvasSize.y / 2});
    const canvasWallSize = {x: canvas.width, y: 20}

    // Public functions
    function update(dt) {
        if (p1.getScore() >= totalScore) { // WIll do for p2 when i get to it
            console.log("GAME OVER");
        }

        if (!ball.getPosition()) {
            ball.spawn();
        }

        ball.move(dt);
        p1.move(dt);
        
        // Check collision for player paddles
        if (ball.checkCollision(p1.getPosition(), p1.getSize())) {
            console.log("HIT PLAYER 1 ==> BOUNCE")
            ball.reset();
            return;
        }

        // Check ball against map boundaries
        const ballPos = ball.getPosition();
        if (ballPos.x < 0) { // Left
            console.log("HIT LEFT MAP ==> RESET BALL, GIVE POINT TO P2")
            ball.reset();
        } else if (ballPos.x > canvas.width) { // Right
            console.log("HIT RIGHT MAP ==> RESET BALL, GIVE POINT TO P1");
            p1.incrementScore();
            ball.reset();
        } else if (ballPos.y < 0) { // Top
            console.log("HIT TOP MAP ==> BOUNCE")
        } else if (ballPos.y > canvas.height) { // Bottom
            console.log("HIT BOTTOM MAP ==> BOUNCE")
        }
    }

    function getUIData() {
        return {
            ball: {position: ball.getPosition(), size: ball.getSize()},
            p1: {position: p1.getPosition(), size: p1.getSize(), score: p1.getScore()}
            // Repeat p1 but for p2
        }
    }

    return {
        update,
        getUIData
    };
}

export default game;