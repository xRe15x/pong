import Player from "./player.js";
import Ball from "./ball.js";
import AI from "./ai.js";

function game(dt, totalScore = 10) {
    const canvas = document.getElementById("game"); // Get canvas for logic purposes only
    const canvasSize = {x: canvas.width, y: canvas.height};

    // Players
    const p1 = Player(30, canvasSize.y); // User
    const p2 = AI([canvasSize.x - 30, canvasSize.y, true]); // AI

    // Ball
    const ball = Ball({x: canvasSize.x / 2, y: canvasSize.y / 2});
    const canvasWallSize = {x: canvas.width, y: 20}

    // Public functions
    function update(dt) {
        if (p1.getScore() >= totalScore || p2.player.getScore() >= totalScore) { // WIll do for p2 when i get to it
            console.log("GAME OVER");
        }

        if (!ball.getPosition()) {
            ball.spawn();
        }

        ball.move(dt);
        p1.move(dt);
        p2.move(ball.getPosition(), ball.getVelocity(), dt);
        
        // Check collision for player paddles
        const p1Pos = p1.getPosition();
        const p1Size = p1.getSize();

        const p2Pos = p2.player.getPosition();
        const p2Size = p2.player.getSize();

        if (ball.checkCollision(p1Pos, p1Size)) { // Player 1
            console.log("HIT PLAYER 1 ==> BOUNCE")
            ball.bounce(p1Pos, p1Size);
            return;
        } else if (ball.checkCollision(p2Pos, p2Size)) { // Player 2
            console.log("HIT PLAYER 2 ==> BOUNCE");
            ball.bounce(p2Pos, p2Size);
            return;
        }

        // Check ball against map boundaries
        const ballPos = ball.getPosition();
        if (ballPos.x < 0 || ballPos.x > canvas.width) { // Left and right
            const hitLeft = ballPos.x < 0;
            if (hitLeft) { // Player 2 gains a point
                p2.player.incrementScore();
            } else { // Player 1 gains a point
                p1.incrementScore();
            }
            ball.reset();
        } else if (ballPos.y < 0 || ballPos.y > canvas.height) { // Top and bottom
            ball.flipY(); // Apparently for hitting top and bottom you don't need any advanced calculations so flipping the Y will do
        }
    }

    function getUIData() {
        return {
            ball: {position: ball.getPosition(), size: ball.getSize()},
            p1: {position: p1.getPosition(), size: p1.getSize(), score: p1.getScore()},
            p2: {position: p2.player.getPosition(), size: p2.player.getSize(), score: p2.player.getScore()}
        }
    }

    return {
        update,
        getUIData
    };
}

export default game;