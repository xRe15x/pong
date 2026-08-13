import "./style.css";
import Game from "./game.js";

let dt = 0;

const game = Game();

function update(timeStamp) {
    requestAnimationFrame(update);

    dt = timeStamp - dt;
    //console.log(dt);

    game.update();
};

requestAnimationFrame(update);

console.log("JS running!");