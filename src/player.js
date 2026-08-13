function player(xPos, canvasY) {
    let score = 0;

    const paddleSize = {x: 20, y: 80};
    let paddlePos = {x: xPos, y: canvasY / 2 - paddleSize.y / 2}; // Y position
    let paddleVelocity = -100; // -1, 0 or +1

    // Public functions
    function move(dt) {
        if (paddlePos.y > canvasY - paddleSize.y / 2 || paddlePos.y < 0 + paddleSize.y / 2) { // Don't allow moving outside of map
            console.log("CANNOT MOVE OUT OF BOUNDS");
            return;
        }

        paddlePos.y += paddleVelocity * dt;
        console.log(paddlePos.y);
    };

    return {move};
};

export default player;