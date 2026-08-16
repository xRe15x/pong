function ball(spawnPos) {
    let position = null; // Null means the ball has not yet spawned, otherwise it's {x: int, y: int};
    const velocity = {x: 0, y: 0};
    const size = {x: 10, y: 10};

    // Public functions
    function spawn() {
        position = {...spawnPos};

        // Temp reset to velocity
        velocity.x = -250
        velocity.y = 0;

        console.log("SPAWNED BALL");
    }

    function move(dt) {
        if (!position) return;

        position.x += velocity.x * dt;
        position.y += velocity.y * dt;
    }

    function checkCollision(pos, posSize) {
        if (!pos || !posSize) {
            console.warn("No position and/or size provided to check for collision");
            return false;
        }

        const ballPoints = {
            topLeft: {x: position.x - size.x / 2, y: position.y - size.y / 2},
            bottomRight: {x: position.x + size.x / 2, y: position.y + size.y / 2},
        };

        const posPoints = {
            topLeft: {x: pos.x - posSize.x / 2, y: pos.y - posSize.y / 2},
            bottomRight: {x: pos.x + posSize.x / 2, y: pos.y + posSize.y / 2},
        };

        // Check if NOT overlapping then return false
        if (posPoints.topLeft.x >= ballPoints.bottomRight.x || posPoints.bottomRight.x <= ballPoints.topLeft.x) return false;
        if (posPoints.topLeft.y >= ballPoints.bottomRight.y || posPoints.bottomRight.y <= ballPoints.topLeft.y) return false;

        return true;
    }

    function bounce(paddlePos, paddleSize) {
        // Credits to Richard Carter from his reply in https://gamedev.stackexchange.com/questions/4253/in-pong-how-do-you-calculate-the-balls-direction-when-it-bounces-off-the-paddl
        // where he explained what he done for his pong games deflections

        const maxAngle = 60;

        const minSpeed = 250;
        const maxSpeed = 450;

        const paddleNormalY = (paddlePos.y - position.y) / (paddleSize.y / 2); // Get between -1 and 1 where the ball hit the paddle
        
        const newAngle = (paddleNormalY * maxAngle) * (Math.PI / 180); // Convert from degrees to radians
        const newSpeed = minSpeed + Math.abs(paddleNormalY * (maxSpeed - minSpeed)); // Calculate speed and cap it between min and max

        const isRightPaddle = position.x < paddlePos.x ? -1 : 1;

        // Change angle back to X and Y
        velocity.x = newSpeed * Math.cos(newAngle) * isRightPaddle;
        velocity.y = newSpeed * -Math.sin(newAngle);
    }

    return {
        getPosition: () => position,
        getSize: () => size,
        getVelocity: () => velocity,
        flipY: () => velocity.y = -velocity.y,
        spawn,
        move,
        checkCollision,
        bounce,
        reset: () => {
            position = null;
        }
    };
};

export default ball;