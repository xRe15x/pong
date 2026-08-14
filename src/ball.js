function ball(spawnPos) {
    let position = null; // Null means the ball has not yet spawned, otherwise it's {x: int, y: int};
    const velocity = {x: 0, y: 0};
    const size = {x: 10, y: 10};

    // Public functions
    function spawn() {
        position = spawnPos;
        console.log("SPAWNED BALL");
    };

    function move(dt) {
        if (!position) return;

        position.x += velocity.x * dt;
        position.y += velocity.y * dt;

        checkCollision({x: 50, y: 50}, {x: 20, y: 50});
    };

    function checkCollision(pos, posSize) {
        if (!pos || !posSize) {
            console.warn("No position and/or size provided to check for collision");
            return false;
        };

        const ballPoints = {
            topLeft: {x: position.x - size.x / 2, y: position.y - size.y / 2},
            bottomRight: {x: position.x + size.x / 2, y: position.y + size.y / 2},
        };

        const posPoints = {
            topLeft: {x: pos.x - posSize.x / 2, y: pos.y - posSize.y / 2},
            bottomRight: {x: pos.x + posSize.x / 2, y: pos.y + posSize.y / 2},
        };

        document.getElementById("game").getContext("2d").fillRect(ballPoints.topLeft.x, ballPoints.topLeft.y, 5, 5);
        document.getElementById("game").getContext("2d").fillRect(ballPoints.bottomRight.x, ballPoints.bottomRight.y, 5, 5);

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