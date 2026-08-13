function player(xPos, canvasY) {
    let score = 0;

    const paddleSize = {x: 20, y: 80};
    let paddlePos = {x: xPos, y: canvasY / 2 - paddleSize.y / 2}; // Y position
    let paddleVelocity = 0;

    const moveVelocity = 100;
    const moveKeys = {w: moveVelocity, ArrowUp: moveVelocity, s: -moveVelocity, ArrowDown: -moveVelocity}; // Valid keys and the velocity to be set to on key down
    const holdingKeys = []; // For tracking held keys

    // Public functions
    function move(dt) {
        if (paddlePos.y > canvasY - paddleSize.y / 2 || paddlePos.y < 0 + paddleSize.y / 2) { // Don't allow moving outside of map
            console.log("CANNOT MOVE OUT OF BOUNDS");
            return;
        };

        paddlePos.y += paddleVelocity * dt;
        console.log(paddlePos.y);
    };

    // Should probably move this to the ball instead of the player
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

    // Listeners for moving paddle
    document.addEventListener("keydown", event => {
        if (moveKeys[event.key]) { // Valid key
            paddleVelocity = moveKeys[event.key]; // Set velocity
            holdingKeys[event.key] = true; // Track held key
        };
    });

    document.addEventListener("keyup", event => {
        if (moveKeys[event.key]) {
            delete holdingKeys[event.key];
            if (Object.values(holdingKeys).length === 0) { // If no valid held keys
                paddleVelocity = 0;
            }
        };
    })

    return {move};
};

export default player;