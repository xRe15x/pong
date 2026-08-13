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

    return {
        getPosition: () => position,
        spawn,
        move
    };
};

export default ball;