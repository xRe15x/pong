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
        const futurePosY = paddlePos.y + paddleVelocity * dt;
        //console.log("FUTURE: ", futurePosY)
        if (futurePosY > canvasY - paddleSize.y / 2 || futurePosY < 0 + paddleSize.y / 2) { // Don't allow moving outside of map
            console.log("CANNOT MOVE OUT OF BOUNDS");
            return;
        };

        paddlePos.y = futurePosY;
        console.log(paddlePos.y);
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