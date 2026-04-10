document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const statusDisplay = document.getElementById('status');
    const xScoreDisplay = document.getElementById('xScore');
    const oScoreDisplay = document.getElementById('oScore');
    const resetBtn = document.getElementById('resetBtn');
    
    let currentPlayer = 'X'; 
    let gameState = ["", "", "", "", "", "", "", "", ""];
    let scores = { X: 0, O: 0 };
    let gameActive = true;

    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    function handleCellClick(e) {
        const clickedCell = e.target;
        const cellIndex = parseInt(clickedCell.getAttribute('data-index'));

        if (gameState[cellIndex] !== "" || !gameActive) return;

        // FIX: Force play click sound
        const clickSnd = document.getElementById('clickSound');
        clickSnd.pause(); // Reset any existing play
        clickSnd.currentTime = 0; // Rewind to start
        clickSnd.play().catch(error => console.log("Audio block:", error));

        gameState[cellIndex] = currentPlayer;
        clickedCell.innerHTML = `<span>${currentPlayer}</span>`;
        
        checkResult();
    }

    function checkResult() {
        let roundWon = false;
        let winCombo = [];

        for (let condition of winningConditions) {
            const [a, b, c] = condition;
            if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
                roundWon = true;
                winCombo = condition;
                break;
            }
        }

        if (roundWon) {
            document.getElementById('winSound').play();
            winCombo.forEach(index => cells[index].classList.add('winner'));
            statusDisplay.textContent = `Player ${currentPlayer} Wins! 🎉`;
            scores[currentPlayer]++;
            xScoreDisplay.textContent = scores.X;
            oScoreDisplay.textContent = scores.O;
            gameActive = false;
            return;
        }

        if (!gameState.includes("")) {
            statusDisplay.textContent = "It's a Draw! 🤝";
            gameActive = false;
            return;
        }

        // SWAP PLAYER AND UPDATE TURN TEXT
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
    }

    function resetGame() {
        currentPlayer = 'X';
        gameState = ["", "", "", "", "", "", "", "", ""];
        gameActive = true;
        statusDisplay.textContent = "Player X's Turn";
        cells.forEach(cell => {
            cell.innerHTML = "";
            cell.classList.remove('winner');
        });
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    resetBtn.addEventListener('click', resetGame);
});