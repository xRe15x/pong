import "./style.css";
import Game from "./game.js";

let lastTime = 0; // Time of previous frame

const game = Game();

function update(timeStamp) {
    requestAnimationFrame(update);

    if (!lastTime) lastTime = timeStamp;
    const dt = (timeStamp - lastTime) / 1000; // Divide by 1000 to go from milliseconds to seconds
    lastTime = timeStamp; // Set the lastTime to this time, so it's ready for the next frame

    game.update(dt);
};

requestAnimationFrame(update);

console.log("JS running!");