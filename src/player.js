function player(xPos, canvasY, isAI = false) {
    let score = 0;

    const size = {x: 20, y: 80};
    let position = {x: xPos, y: canvasY / 2}; // Y position
    let velocity = 0;

    const moveVelocity = 300;
    const moveKeys = {w: -moveVelocity, ArrowUp: -moveVelocity, s: moveVelocity, ArrowDown: moveVelocity}; // Valid keys and the velocity to be set to on key down
    const holdingKeys = []; // For tracking held keys

    // Public functions
    function move(dt) {
        const futurePosY = position.y + velocity * dt;
        
        if (futurePosY > canvasY - size.y / 2 || futurePosY < 0 + size.y / 2) { // Don't allow moving outside of map
            console.log("CANNOT MOVE OUT OF BOUNDS");
            return;
        }

        position.y = futurePosY;
    }

    // Listeners for moving paddle
    if (!isAI) {
        document.addEventListener("keydown", event => {
            if (moveKeys[event.key]) { // Valid key
                velocity = moveKeys[event.key]; // Set velocity
                holdingKeys[event.key] = true; // Track held key
            }
        });

        document.addEventListener("keyup", event => {
            if (moveKeys[event.key]) {
                delete holdingKeys[event.key];
                if (Object.values(holdingKeys).length === 0) { // If no valid held keys
                    velocity = 0;
                }
            }
        });
    }

    return {
        getPosition: () => position,
        getSize: () => size,
        getScore: () => score,
        incrementScore: () => score += 1,
        getMoveVelocity: () => moveVelocity,
        setVelocity: (vel) => velocity = vel,
        move
    };
};

export default player;