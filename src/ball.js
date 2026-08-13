function ball(spawnPos) {
    let position = null; // Null means the ball has not yet spawned, otherwise it's {x: int, y: int};

    // Public functions
    function spawn() {
        position = spawnPos;
    };

    return {
        getPosition: () => position
    };
};

export default ball;