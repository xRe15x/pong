import Player from "./player.js";
import Ball from "./ball.js";

function game(dt, totalScore = 10) {
    const canvas = document.getElementById("game"); // Get canvas for logic purposes only
    const canvasSize = {x: canvas.width, y: canvas.height};

    // Players
    const p1 = Player(20, canvasSize.y); // User
    const p2 = null; // AI -> Player(canvasSize.x - 20);

    // Ball
    const ball = Ball({x: canvasSize.x / 2, y: canvasSize.y / 2});

    // Public functions
    function update(dt) {
        if (!ball.getPosition()) {
            ball.spawn();
        }

        ball.move(dt);

        p1.move(dt);

        // console.log(ball.getPosition());
    };

    // Check inputs "W", "S", "UP_ARROW" and "DOWN_ARROW" to move paddle

    return {update};
}

export default game;