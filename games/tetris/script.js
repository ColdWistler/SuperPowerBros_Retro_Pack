const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const nextCanvas = document.getElementById('nextCanvas');
const nextCtx = nextCanvas.getContext('2d');

const COLS = 10;
const ROWS = 20;
const BLOCK_SIZE = 30;

let board = [];
let currentPiece = null;
let nextPiece = null;
let score = 0;
let lines = 0;
let level = 1;
let dropTime = 1000;
let lastDropTime = 0;
let gameOver = false;
let paused = false;

const PIECES = [
    { shape: [[1, 1, 1, 1]], color: 'I' },  // I
    { shape: [[1, 1], [1, 1]], color: 'O' },  // O
    { shape: [[0, 1, 0], [1, 1, 1]], color: 'T' },  // T
    { shape: [[0, 1, 1], [1, 1, 0]], color: 'S' },  // S
    { shape: [[1, 1, 0], [0, 1, 1]], color: 'Z' },  // Z
    { shape: [[1, 0, 0], [1, 1, 1]], color: 'J' },  // J
    { shape: [[0, 0, 1], [1, 1, 1]], color: 'L' }   // L
];

const COLORS = {
    'I': '#00ffff',
    'O': '#ffff00',
    'T': '#ff00ff',
    'S': '#00ff00',
    'Z': '#ff0000',
    'J': '#0000ff',
    'L': '#ff8800'
};

class Piece {
    constructor(shape, color) {
        this.shape = shape;
        this.color = color;
        this.x = Math.floor(COLS / 2) - Math.floor(shape[0].length / 2);
        this.y = 0;
    }

    rotate() {
        const rows = this.shape.length;
        const cols = this.shape[0].length;
        const rotated = Array(cols).fill().map(() => Array(rows).fill(0));
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                rotated[j][rows - 1 - i] = this.shape[i][j];
            }
        }
        
        return rotated;
    }
}

function initBoard() {
    board = Array(ROWS).fill().map(() => Array(COLS).fill(0));
}

function drawBlock(ctx, x, y, color) {
    // Main block
    ctx.fillStyle = color;
    ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    // Neon glow effect
    ctx.shadowBlur = 15;
    ctx.shadowColor = color;
    ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    ctx.shadowBlur = 0;
    
    // Border
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    // Inner glow
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(x * BLOCK_SIZE + 3, y * BLOCK_SIZE + 3, BLOCK_SIZE - 6, 3);
    ctx.fillRect(x * BLOCK_SIZE + 3, y * BLOCK_SIZE + 3, 3, BLOCK_SIZE - 6);
}

function drawBoard() {
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            if (board[row][col]) {
                drawBlock(ctx, col, row, COLORS[board[row][col]]);
            }
        }
    }
    
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= COLS; i++) {
        ctx.beginPath();
        ctx.moveTo(i * BLOCK_SIZE, 0);
        ctx.lineTo(i * BLOCK_SIZE, canvas.height);
        ctx.stroke();
    }
    for (let i = 0; i <= ROWS; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * BLOCK_SIZE);
        ctx.lineTo(canvas.width, i * BLOCK_SIZE);
        ctx.stroke();
    }
}

function drawPiece(ctx, piece, offsetX = 0, offsetY = 0, blockSize = BLOCK_SIZE) {
    piece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) {
                const drawX = x + (piece.x || offsetX);
                const drawY = y + (piece.y || offsetY);
                
                ctx.fillStyle = COLORS[piece.color];
                ctx.fillRect(drawX * blockSize, drawY * blockSize, blockSize, blockSize);
                
                ctx.strokeStyle = '#000';
                ctx.strokeRect(drawX * blockSize, drawY * blockSize, blockSize, blockSize);
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
                ctx.fillRect(drawX * blockSize + 2, drawY * blockSize + 2, blockSize - 4, 4);
                ctx.fillRect(drawX * blockSize + 2, drawY * blockSize + 2, 4, blockSize - 4);
            }
        });
    });
}

function drawNext() {
    nextCtx.fillStyle = '#111';
    nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height);
    
    if (nextPiece) {
        const blockSize = 15;
        const offsetX = (nextCanvas.width - nextPiece.shape[0].length * blockSize) / 2 / blockSize;
        const offsetY = (nextCanvas.height - nextPiece.shape.length * blockSize) / 2 / blockSize;
        
        drawPiece(nextCtx, { ...nextPiece, x: offsetX, y: offsetY }, 0, 0, blockSize);
    }
}

function collision(piece, board, offsetX = 0, offsetY = 0) {
    for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
            if (piece.shape[y][x]) {
                const newX = piece.x + x + offsetX;
                const newY = piece.y + y + offsetY;
                
                if (newX < 0 || newX >= COLS || newY >= ROWS) {
                    return true;
                }
                
                if (newY >= 0 && board[newY][newX]) {
                    return true;
                }
            }
        }
    }
    return false;
}

function merge(piece, board) {
    piece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) {
                const boardY = piece.y + y;
                const boardX = piece.x + x;
                if (boardY >= 0) {
                    board[boardY][boardX] = piece.color;
                }
            }
        });
    });
}

const particles = [];

class Particle {
    constructor(x, y, color) {
        this.x = x * BLOCK_SIZE + BLOCK_SIZE / 2;
        this.y = y * BLOCK_SIZE + BLOCK_SIZE / 2;
        this.color = color;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = Math.random() * -10 - 5;
        this.life = 1;
        this.decay = 0.02;
        this.size = Math.random() * 4 + 2;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.5;
        this.vx *= 0.98;
        this.life -= this.decay;
        this.size *= 0.98;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

function createExplosion(row, color) {
    for (let col = 0; col < COLS; col++) {
        if (board[row][col] === color) {
            for (let i = 0; i < 5; i++) {
                particles.push(new Particle(col, row, COLORS[color]));
            }
        }
    }
}

function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.update();
        
        if (particle.life <= 0 || particle.y > canvas.height) {
            particles.splice(i, 1);
        }
    }
}

function drawParticles() {
    particles.forEach(particle => particle.draw(ctx));
}

function clearLines() {
    let linesCleared = 0;
    const clearedRows = [];
    
    for (let y = ROWS - 1; y >= 0; y--) {
        if (board[y].every(cell => cell !== 0)) {
            clearedRows.push(y);
        }
    }
    
    clearedRows.forEach(row => {
        const lineColor = board[row][0];
        createExplosion(row, lineColor);
        board.splice(row, 1);
        board.unshift(Array(COLS).fill(0));
        linesCleared++;
    });
    
    if (linesCleared > 0) {
        lines += linesCleared;
        score += linesCleared * 100 * level;
        
        if (linesCleared === 4) {
            score += 400 * level;
            // Extra special effect for Tetris
            for (let i = 0; i < 20; i++) {
                particles.push(new Particle(
                    Math.random() * COLS,
                    Math.random() * ROWS,
                    COLORS[Math.floor(Math.random() * 7) + 1]
                ));
            }
        }
        
        level = Math.floor(lines / 10) + 1;
        dropTime = Math.max(100, 1000 - (level - 1) * 100);
        
        updateDisplay();
    }
}

function updateDisplay() {
    document.getElementById('score').textContent = score;
    document.getElementById('lines').textContent = lines;
    document.getElementById('level').textContent = level;
}

function spawnPiece() {
    if (nextPiece) {
        currentPiece = new Piece(nextPiece.shape, nextPiece.color);
    } else {
        const piece = PIECES[Math.floor(Math.random() * PIECES.length)];
        currentPiece = new Piece(piece.shape, piece.color);
    }
    
    const nextPieceData = PIECES[Math.floor(Math.random() * PIECES.length)];
    nextPiece = new Piece(nextPieceData.shape, nextPieceData.color);
    
    if (collision(currentPiece, board)) {
        gameOver = true;
        showGameOver();
    }
}

function movePiece(dx, dy) {
    if (!collision(currentPiece, board, dx, dy)) {
        currentPiece.x += dx;
        currentPiece.y += dy;
        return true;
    }
    return false;
}

function rotatePiece() {
    const rotated = currentPiece.rotate();
    const oldShape = currentPiece.shape;
    currentPiece.shape = rotated;
    
    if (collision(currentPiece, board)) {
        currentPiece.shape = oldShape;
        return false;
    }
    return true;
}

function hardDrop() {
    while (movePiece(0, 1)) {
        score += 2;
    }
    updateDisplay();
}

function gameLoop(currentTime) {
    if (!gameOver && !paused) {
        if (currentTime - lastDropTime > dropTime) {
            if (!movePiece(0, 1)) {
                merge(currentPiece, board);
                clearLines();
                spawnPiece();
            }
            lastDropTime = currentTime;
        }
        
        updateParticles();
        drawBoard();
        drawPiece(ctx, currentPiece);
        drawParticles();
        drawNext();
    }
    
    requestAnimationFrame(gameLoop);
}

function showGameOver() {
    document.getElementById('gameOverOverlay').style.display = 'flex';
}

function restartGame() {
    board = [];
    currentPiece = null;
    nextPiece = null;
    score = 0;
    lines = 0;
    level = 1;
    dropTime = 1000;
    lastDropTime = 0;
    gameOver = false;
    paused = false;
    
    document.getElementById('gameOverOverlay').style.display = 'none';
    document.getElementById('pauseOverlay').style.display = 'none';
    
    initBoard();
    updateDisplay();
    spawnPiece();
}

function togglePause() {
    if (!gameOver) {
        paused = !paused;
        document.getElementById('pauseOverlay').style.display = paused ? 'flex' : 'none';
    }
}

document.addEventListener('keydown', (e) => {
    if (gameOver) {
        if (e.key === 'Enter' || e.key === ' ') {
            restartGame();
        }
        return;
    }
    
    if (e.key === 'p' || e.key === 'P') {
        togglePause();
        return;
    }
    
    if (paused) return;
    
    switch(e.key) {
        case 'ArrowLeft':
            movePiece(-1, 0);
            break;
        case 'ArrowRight':
            movePiece(1, 0);
            break;
        case 'ArrowDown':
            if (movePiece(0, 1)) {
                score += 1;
                updateDisplay();
            }
            break;
        case 'ArrowUp':
            rotatePiece();
            break;
        case ' ':
            hardDrop();
            break;
    }
});

initBoard();
updateDisplay();
spawnPiece();
requestAnimationFrame(gameLoop);