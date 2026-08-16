function ui() {
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");

    const p1Score = document.getElementById("p1-score");
    const p2Score = document.getElementById("p2-score");

    // Public functions
    function update(UIData) {
        const {ball, p1, p2} = UIData;
        if (!ball.position) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw ball
        ctx.fillStyle = "rgb(255,255,255)";
        ctx.fillRect(ball.position.x - ball.size.x / 2, ball.position.y - ball.size.y / 2, ball.size.x, ball.size.y);

        // Draw p1
        ctx.fillStyle = "rgb(255,0,0)";
        ctx.fillRect(p1.position.x - p1.size.x / 2, p1.position.y - p1.size.y / 2, p1.size.x, p1.size.y);

        // Draw p2
        ctx.fillStyle = "rgb(255,0,0)";
        ctx.fillRect(p2.position.x - p2.size.x / 2, p2.position.y - p2.size.y / 2, p2.size.x, p2.size.y);

        // Update p1 and p2 scores
        p1Score.textContent = p1.score;
        p2Score.textContent = p2.score;
    }

    return {update};
}

export default ui;