
const tiles = document.querySelectorAll('.tile');
const board = document.querySelector('.board');
const startBtn = document.getElementById('startBtn');
const roundEl = document.getElementById('round');
const messageEl = document.getElementById('message');

const COLORS = ['green', 'red', 'yellow', 'blue']

let simonSequence = [];
let playerIndex = 0;
let round = 0;
let isSimonPlaying = false;
let isGameActive = false;

startBtn.addEventListener('click', startGame);

function startGame() {
    simonSequence = [];
    playerIndex = 0;
    round = 0;
    isGameActive = true;
    messageEl.textContent = "Watch the sequence...";
    startBtn.disabled = true;

    nextRound();
}

function nextRound() {
    round++;
    roundEl.textContent = round;
    playerIndex = 0;

    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    simonSequence.push(randomColor);

    playSimonSequence();
}

function playSimonSequence() {
    isSimonPlaying = true;
    board.classList.add('disabled');
    messageEl.textContent = "Watch the sequence...";


    simonSequence.forEach((color, idx) => {
        const delay = 600 * (idx - 1);
        setTimeout(() => {
            flashTile(color);
            
            if(idx === simonSequence.length - 1) {
                setTimeout(() => {
                    isSimonPlaying = false;
                    board.classList.remove('disabled');
                    messageEl.textContent = 'Your turn!';
                }, 450)
            }
        }, delay)
    })
}

function flashTile(color) {
    const tile = document.querySelector(`.tile[data-color ="${color}"]`)
    tile.classList.add('active');

    setTimeout(() => {
        tile.classList.remove('active');
    }, 300);
}

tiles.forEach((tile) => {
    tile.addEventListener('click', handleTileClick)
});

function handleTileClick(e) {
    if(!isGameActive) return;
    if(isSimonPlaying) return;

    const clickedColor = e.target.dataset.color;

    flashTile(clickedColor);

    const expectedColor = simonSequence[playerIndex];

    if (clickedColor !== expectedColor) {
        endGame();
        return;
    }

    playerIndex++;

    if(playerIndex === simonSequence.length) {
        messageEl.textContent = 'Nice! Next round...';
        board.classList.add('disabled');
        isSimonPlaying = true;

        setTimeout(() => {
            nextRound();
        }, 1000)
    }
}

function endGame() {
    isGameActive = false;
    isSimonPlaying = false;
    board.classList.add('disabled');

    messageEl.textContent = `Game Over - you reached round ${round}.`;

    startBtn.disabled = false;
}