import Player from "./player.js";

function ai(playerArgs) {
    const player = Player(...playerArgs);

    function move(ballPos, ballVel, dt) {
        const playerPos = player.getPosition();
        const distanceFromBall = playerPos.x - ballPos.x;
        const time = distanceFromBall / ballVel.x;

        const range = Math.random() * 30 - 15;
        console.log(range);

        if (playerPos.y > ballPos.y) { // Player is above ball -> move down
            player.setVelocity(-player.getMoveVelocity());
        } else if (playerPos.y < ballPos.y) { // Player is below ball -> move up
            player.setVelocity(player.getMoveVelocity());
        }

        player.move(dt);
    }

    return {
        player,
        move
    };
}

export default ai;