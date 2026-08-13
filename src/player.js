function player(xPos, canvasY) {
    let score = 0;

    const paddleSize = {x: 20, y: 80};
    let paddlePos = {x: xPos, y: canvasY / 2 - paddleSize.y / 2}; // Y position
    let paddleVelocity = 100; // -1, 0 or +1

    // Public functions
    function move(dt) {
        paddlePos.y += paddleVelocity * dt;
        //document.getElementById("game").getContext("2d").fillRect(paddlePos.x, paddlePos.y, paddleSize.x, paddleSize.y);
    };

    return {move};
};

export default player;