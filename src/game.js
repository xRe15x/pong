import Player from "./player.js";
import Ball from "./ball.js";

function game(totalScore = 10) {
    // Players
    const p1 = Player(); // User
    const p2 = null; // AI

    // Ball
    const ball = Ball();

    // Public functions
    function update() {
        //console.log(ball.getPosition());
    };

    // Check inputs "W", "S", "UP_ARROW" and "DOWN_ARROW" to move paddle

    return {update};
}

export default game;