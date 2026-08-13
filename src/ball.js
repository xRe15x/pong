function ball(spawnPos) {
    let position = null; // Null means the ball has not yet spawned, otherwise it's {x: int, y: int};
    const velocity = {x: 5, y: 0};

    // Public functions
    function spawn() {
        position = spawnPos;
        console.log("SPAWNED BALL");
    };

    function move(dt) {
        if (!position) return;

        position.x += velocity.x * dt;
        position.y += velocity.y * dt;
    }

    function checkCollision(pos) {
        if (!pos) {
            console.warn("No position provided to check for collision");
            return false;
        };

        const topLeft = {x: paddlePos.x - paddleSize.x / 2, y: paddlePos.y - paddleSize.y / 2}
        const bottomRight = {x: paddlePos.x + paddleSize.x / 2, y: paddlePos.y + paddleSize.y / 2};

        if (pos.x < topLeft.x || pos.x > bottomRight.x) return false;
        if (pos.y < topLeft.y || pos.y > bottomRight.y) return false;

        return true;
    };

    return {
        getPosition: () => position,
        spawn,
        move,
        checkCollision
    };
};

export default ball;