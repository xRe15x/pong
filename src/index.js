import "./style.css";
import Game from "./game.js";
import UI from "./ui.js";

let lastTime = 0; // Time of previous frame

const game = Game();
const ui = UI();

function update(timeStamp) {
    requestAnimationFrame(update);

    if (!lastTime) lastTime = timeStamp;
    const dt = (timeStamp - lastTime) / 1000; // Divide by 1000 to go from milliseconds to seconds
    lastTime = timeStamp; // Set the lastTime to this time, so it's ready for the next frame

    game.update(dt);
    ui.update(game.getUIData());
};

requestAnimationFrame(update);

console.log("JS running!");