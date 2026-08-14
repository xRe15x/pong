function ball(spawnPos) {
    let position = null; // Null means the ball has not yet spawned, otherwise it's {x: int, y: int};
    const velocity = {x: -100, y: 0};
    const size = {x: 10, y: 10};

    // Public functions
    function spawn() {
        position = {...spawnPos};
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

    return {
        getPosition: () => position,
        getSize: () => size,
        spawn,
        move,
        checkCollision,
        reset: () => {
            position = null;
        }
    };
};

export default ball;