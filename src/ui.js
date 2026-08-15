function ui() {
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");

    const p1Score = document.getElementById("p1-score");
    const p2Score = document.getElementById("p2-score");

    // Public functions
    function update(UIData) {
        const {ball, p1} = UIData;
        if (!ball.position) return;
        
        //console.log(ball, p1);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "rgb(255,255,255)";
        ctx.fillRect(ball.position.x - ball.size.x / 2, ball.position.y - ball.size.y / 2, ball.size.x, ball.size.y);

        ctx.fillStyle = "rgb(255,0,0)"
        ctx.fillRect(p1.position.x - p1.size.x / 2, p1.position.y - p1.size.y / 2, p1.size.x, p1.size.y);

        p1Score.textContent = p1.score;
    }

    return {update};
}

export default ui;