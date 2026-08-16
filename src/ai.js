import Player from "./player.js";

function ai(playerArgs) {
    const player = Player(...playerArgs);

    return {
        player
    };
}

export default ai;