const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

class StarField {
    constructor() {
        this.stars = [];
        this.starPool = [];
        this.createStars();
    }
    
    createStars() {
        const starCount = 50;
        for (let i = 0; i < starCount; i++) {
            this.stars.push(this.createStar());
        }
    }
    
    createStar() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.5,
            speed: Math.random() * 0.3 + 0.1,
            brightness: Math.random(),
            twinkle: Math.random() * Math.PI * 2
        };
    }
    
    update() {
        const time = Date.now() * 0.001;
        this.stars.forEach(star => {
            star.y += star.speed;
            star.brightness = 0.3 + Math.sin(time + star.twinkle) * 0.7;
            
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });
    }
    
    draw() {
        this.stars.forEach(star => {
            const alpha = Math.max(0, Math.min(1, star.brightness * 0.8));
            if (alpha > 0.1) {
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                ctx.fillRect(star.x, star.y, star.size, star.size);
            }
        });
    }
}

class Particle {
    constructor(x, y, color, type = 'square') {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 6;
        this.vy = (Math.random() - 0.5) * 6;
        this.size = Math.random() * 2 + 0.5;
        this.life = 1;
        this.decay = Math.random() * 0.015 + 0.01;
        this.color = color;
        this.type = type;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.2;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.life -= this.decay;
        this.size *= 0.97;
        this.rotation += this.rotationSpeed;
    }
    
    draw() {
        if (this.life <= 0.05) return;
        
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        if (this.type === 'triangle') {
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.lineTo(-this.size, this.size);
            ctx.lineTo(this.size, this.size);
            ctx.closePath();
            ctx.fill();
        } else if (this.type === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        }
        
        ctx.restore();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
    
    isDead() {
        return this.life <= 0 || this.size < 0.3;
    }
}

class DeathEffect {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.particles = [];
        this.shockwave = {
            x: x,
            y: y,
            radius: 0,
            maxRadius: 40,
            life: 1
        };
        this.createExplosion();
    }
    
    createExplosion() {
        const particleTypes = ['square', 'triangle', 'circle'];
        const particleCount = 8 + Math.floor(Math.random() * 7);
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const speed = 2 + Math.random() * 4;
            const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
            
            const particle = new Particle(this.x, this.y, this.color, type);
            particle.vx = Math.cos(angle) * speed;
            particle.vy = Math.sin(angle) * speed;
            particle.size = Math.random() * 3 + 1;
            
            this.particles.push(particle);
        }
        
        for (let i = 0; i < 5; i++) {
            const spark = new Particle(this.x, this.y, '#ffffff', 'square');
            spark.vx = (Math.random() - 0.5) * 8;
            spark.vy = (Math.random() - 0.5) * 8;
            spark.decay = 0.02;
            spark.size = 1;
            this.particles.push(spark);
        }
    }
    
    update() {
        this.particles.forEach(particle => particle.update());
        this.particles = this.particles.filter(p => !p.isDead());
        
        if (this.shockwave.radius < this.shockwave.maxRadius) {
            this.shockwave.radius += 3;
            this.shockwave.life -= 0.03;
        }
    }
    
    draw() {
        if (this.shockwave.life > 0) {
            ctx.globalAlpha = this.shockwave.life * 0.3;
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.shockwave.x, this.shockwave.y, this.shockwave.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
        }
        
        this.particles.forEach(particle => particle.draw());
    }
    
    isDead() {
        return this.particles.length === 0 && this.shockwave.life <= 0;
    }
}

class ScreenShake {
    constructor() {
        this.intensity = 0;
        this.duration = 0;
    }
    
    shake(intensity, duration) {
        this.intensity = intensity;
        this.duration = duration;
    }
    
    update() {
        if (this.duration > 0) {
            this.duration--;
            const shakeX = (Math.random() - 0.5) * this.intensity;
            const shakeY = (Math.random() - 0.5) * this.intensity;
            ctx.save();
            ctx.translate(shakeX, shakeY);
            return true;
        }
        return false;
    }
    
    end() {
        if (this.duration <= 0) {
            ctx.restore();
        }
    }
}

class Player {
    constructor() {
        this.width = 40;
        this.height = 30;
        this.x = canvas.width / 2 - this.width / 2;
        this.y = canvas.height - 60;
        this.speed = 5;
        this.buffs = {
            speed: 1,
            fireRate: 1,
            damage: 1,
            multishot: 1
        };
    }
    
    update(keys) {
        const actualSpeed = this.speed * this.buffs.speed;
        
        if (keys.ArrowLeft && this.x > 0) {
            this.x -= actualSpeed;
        }
        if (keys.ArrowRight && this.x < canvas.width - this.width) {
            this.x += actualSpeed;
        }
    }
    
    draw() {
        ctx.fillStyle = '#00ff00';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ff00';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillRect(this.x + 15, this.y - 10, 10, 15);
        ctx.fillRect(this.x + 5, this.y + this.height, 10, 10);
        ctx.fillRect(this.x + 25, this.y + this.height, 10, 10);
        ctx.shadowBlur = 0;
    }
    
    applyBuff(type, value) {
        if (this.buffs.hasOwnProperty(type)) {
            this.buffs[type] *= value;
        }
    }
}

class Bullet {
    constructor(x, y, speedY, isPlayer = true) {
        this.x = x;
        this.y = y;
        this.width = 4;
        this.height = 10;
        this.speedY = speedY;
        this.isPlayer = isPlayer;
        this.active = true;
    }
    
    update() {
        this.y += this.speedY;
        
        if (this.y < 0 || this.y > canvas.height) {
            this.active = false;
        }
    }
    
    draw() {
        const color = this.isPlayer ? '#00ff00' : '#ff0000';
        ctx.fillStyle = color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.shadowBlur = 0;
    }
}

class Invader {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 30;
        this.type = type;
        this.health = type === 1 ? 1 : type === 2 ? 2 : 3;
        this.points = type === 1 ? 10 : type === 2 ? 20 : 30;
        this.active = true;
    }
    
    draw() {
        const color = this.type === 1 ? '#ffffff' : this.type === 2 ? '#ffff00' : '#ff00ff';
        ctx.fillStyle = color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillRect(this.x + 5, this.y - 5, 5, 5);
        ctx.fillRect(this.x + 20, this.y - 5, 5, 5);
        ctx.fillRect(this.x + 10, this.y + this.height, 3, 5);
        ctx.fillRect(this.x + 17, this.y + this.height, 3, 5);
        ctx.shadowBlur = 0;
    }
    
    hit() {
        this.health--;
        if (this.health <= 0) {
            this.active = false;
            const color = this.type === 1 ? '#ffffff' : this.type === 2 ? '#ffff00' : '#ff00ff';
            return { points: this.points, color: color };
        }
        return { points: 0, color: null };
    }
}

class InvaderGrid {
    constructor() {
        this.invaders = [];
        this.x = 50;
        this.y = 50;
        this.speed = 1;
        this.direction = 1;
        this.dropDistance = 20;
        this.createGrid();
    }
    
    createGrid() {
        this.invaders = [];
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 10; col++) {
                const type = row === 0 ? 3 : row <= 2 ? 2 : 1;
                this.invaders.push(new Invader(
                    this.x + col * 40,
                    this.y + row * 40,
                    type
                ));
            }
        }
    }
    
    update() {
        let shouldDrop = false;
        
        for (let invader of this.invaders) {
            if (!invader.active) continue;
            
            invader.x += this.speed * this.direction;
            
            if (invader.x <= 0 || invader.x >= canvas.width - invader.width) {
                shouldDrop = true;
            }
        }
        
        if (shouldDrop) {
            this.direction *= -1;
            for (let invader of this.invaders) {
                invader.y += this.dropDistance;
            }
        }
    }
    
    draw() {
        for (let invader of this.invaders) {
            if (invader.active) {
                invader.draw();
            }
        }
    }
    
    shoot() {
        const activeInvaders = this.invaders.filter(inv => inv.active);
        if (activeInvaders.length > 0 && Math.random() < 0.01) {
            const shooter = activeInvaders[Math.floor(Math.random() * activeInvaders.length)];
            return new Bullet(shooter.x + shooter.width / 2, shooter.y + shooter.height, 3, false);
        }
        return null;
    }
    
    checkCollisions(bullets, game) {
        let score = 0;
        for (let bullet of bullets) {
            if (!bullet.active || !bullet.isPlayer) continue;
            
            for (let invader of this.invaders) {
                if (!invader.active) continue;
                
                if (this.checkCollision(bullet, invader)) {
                    bullet.active = false;
                    const result = invader.hit();
                    score += result.points;
                    
                    if (result.color) {
                        game.deathEffects.push(new DeathEffect(
                            invader.x + invader.width / 2,
                            invader.y + invader.height / 2,
                            result.color
                        ));
                        game.screenShake.shake(3 + this.type, 8);
                    }
                    break;
                }
            }
        }
        return score;
    }
    
    checkCollision(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width &&
               obj1.x + obj1.width > obj2.x &&
               obj1.y < obj2.y + obj2.height &&
               obj1.y + obj1.height > obj2.y;
    }
    
    allDestroyed() {
        return this.invaders.every(inv => !inv.active);
    }
}

class QuestionSystem {
    constructor() {
        this.questions = [
            {
                question: "What does 'DOM' stand for in web development?",
                answers: [
                    { text: "Document Object Model", correct: true, buff: { type: 'fireRate', value: 1.5 } },
                    { text: "Data Object Management", correct: false, buff: { type: 'speed', value: 0.8 } },
                    { text: "Dynamic Output Method", correct: false, buff: { type: 'damage', value: 0.8 } },
                    { text: "Display Orientation Matrix", correct: false, buff: { type: 'speed', value: 0.7 } }
                ]
            },
            {
                question: "Which of these is a JavaScript primitive type?",
                answers: [
                    { text: "Array", correct: false, buff: { type: 'multishot', value: 0.7 } },
                    { text: "Object", correct: false, buff: { type: 'fireRate', value: 0.8 } },
                    { text: "String", correct: true, buff: { type: 'damage', value: 2 } },
                    { text: "Function", correct: false, buff: { type: 'speed', value: 0.9 } }
                ]
            },
            {
                question: "What is the time complexity of binary search?",
                answers: [
                    { text: "O(n)", correct: false, buff: { type: 'speed', value: 0.6 } },
                    { text: "O(log n)", correct: true, buff: { type: 'multishot', value: 2 } },
                    { text: "O(n^2)", correct: false, buff: { type: 'damage', value: 0.7 } },
                    { text: "O(1)", correct: false, buff: { type: 'fireRate', value: 0.8 } }
                ]
            },
            {
                question: "Which CSS property controls transparency?",
                answers: [
                    { text: "transparency", correct: false, buff: { type: 'speed', value: 0.8 } },
                    { text: "opacity", correct: true, buff: { type: 'fireRate', value: 1.8 } },
                    { text: "alpha", correct: false, buff: { type: 'damage', value: 0.8 } },
                    { text: "visible", correct: false, buff: { type: 'multishot', value: 0.7 } }
                ]
            },
            {
                question: "What is the purpose of a constructor in OOP?",
                answers: [
                    { text: "To destroy objects", correct: false, buff: { type: 'speed', value: 0.5 } },
                    { text: "To initialize objects", correct: true, buff: { type: 'multishot', value: 1.5 } },
                    { text: "To copy objects", correct: false, buff: { type: 'fireRate', value: 0.9 } },
                    { text: "To compare objects", correct: false, buff: { type: 'damage', value: 0.8 } }
                ]
            }
        ];
        this.currentQuestion = null;
        this.lastQuestionScore = 0;
    }
    
    shouldAskQuestion(score) {
        const threshold = this.lastQuestionScore + 100;
        if (score >= threshold && Math.random() < 0.3) {
            this.lastQuestionScore = score;
            return true;
        }
        return false;
    }
    
    getQuestion() {
        this.currentQuestion = this.questions[Math.floor(Math.random() * this.questions.length)];
        return this.currentQuestion;
    }
    
    checkAnswer(answerIndex) {
        if (!this.currentQuestion) return null;
        
        const answer = this.currentQuestion.answers[answerIndex];
        return answer;
    }
}

class Game {
    constructor() {
        this.player = new Player();
        this.bullets = [];
        this.invaderGrid = new InvaderGrid();
        this.questionSystem = new QuestionSystem();
        this.keys = {};
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.gameOver = false;
        this.isPaused = false;
        this.lastShot = 0;
        this.currentBuffs = [];
        
        this.starField = new StarField();
        this.particles = [];
        this.screenShake = new ScreenShake();
        this.deathEffects = [];
        this.terminalText = [];
        this.terminalTextTimer = 0;
        
        this.setupEventListeners();
        this.gameLoop();
    }
    
    setupEventListeners() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            
            if (e.key === ' ' && !this.isPaused && !this.gameOver) {
                this.playerShoot();
            }
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }
    
    playerShoot() {
        const now = Date.now();
        const fireRate = 300 / this.player.buffs.fireRate;
        
        if (now - this.lastShot > fireRate) {
            const shotCount = Math.floor(this.player.buffs.multishot);
            for (let i = 0; i < shotCount; i++) {
                const xOffset = (i - (shotCount - 1) / 2) * 15;
                this.bullets.push(new Bullet(
                    this.player.x + this.player.width / 2 + xOffset - 2,
                    this.player.y,
                    -8 * this.player.buffs.damage
                ));
            }
            this.lastShot = now;
        }
    }
    
    update() {
        if (this.gameOver || this.isPaused) return;
        
        this.player.update(this.keys);
        
        this.starField.update();
        
        this.bullets = this.bullets.filter(bullet => {
            bullet.update();
            
            if (!bullet.isPlayer) {
                if (this.checkPlayerCollision(bullet)) {
                    this.lives--;
                    bullet.active = false;
                    
                    for (let i = 0; i < 12; i++) {
                        this.particles.push(new Particle(
                            this.player.x + this.player.width / 2,
                            this.player.y + this.player.height / 2,
                            '#ff0000'
                        ));
                    }
                    this.screenShake.shake(5, 10);
                    this.addTerminalText(`PLAYER DAMAGED! ${this.lives} REMAINING`);
                    
                    if (this.lives <= 0) {
                        this.endGame();
                    }
                }
            }
            
            return bullet.active;
        });
        
        this.particles = this.particles.filter(particle => {
            particle.update();
            return !particle.isDead();
        });
        
        this.deathEffects = this.deathEffects.filter(effect => {
            effect.update();
            return !effect.isDead();
        });
        
        this.screenShake.update();
        
        this.terminalText = this.terminalText.filter(line => {
            line.life -= 0.01;
            return line.life > 0;
        });
        
        this.terminalTextTimer++;
        
        this.invaderGrid.update();
        
        const enemyBullet = this.invaderGrid.shoot();
        if (enemyBullet) {
            this.bullets.push(enemyBullet);
        }
        
        const points = this.invaderGrid.checkCollisions(this.bullets, this);
        if (points > 0) {
            this.score += points;
            
            if (this.terminalTextTimer % 30 === 0) {
                this.addTerminalText(`ENEMY DESTROYED: +${points} POINTS`);
            }
            
            if (this.questionSystem.shouldAskQuestion(this.score)) {
                this.showQuestion();
                this.addTerminalText(`SYSTEM QUERY ACTIVATED`);
            }
        }
        
        if (this.invaderGrid.allDestroyed()) {
            this.nextLevel();
        }
        
        this.updateUI();
    }
    
    checkPlayerCollision(bullet) {
        return bullet.x < this.player.x + this.player.width &&
               bullet.x + bullet.width > this.player.x &&
               bullet.y < this.player.y + this.player.height &&
               bullet.y + bullet.height > this.player.y;
    }
    
    showQuestion() {
        this.isPaused = true;
        const question = this.questionSystem.getQuestion();
        
        const modal = document.getElementById('questionModal');
        const questionText = document.getElementById('questionText');
        const answerOptions = document.getElementById('answerOptions');
        
        questionText.textContent = question.question;
        answerOptions.innerHTML = '';
        
        question.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = answer.text;
            btn.onclick = () => this.answerQuestion(index);
            answerOptions.appendChild(btn);
        });
        
        modal.classList.add('active');
    }
    
    answerQuestion(answerIndex) {
        const answer = this.questionSystem.checkAnswer(answerIndex);
        const modal = document.getElementById('questionModal');
        modal.classList.remove('active');
        
        this.player.applyBuff(answer.buff.type, answer.buff.value);
        
        const status = answer.correct ? 'CORRECT' : 'INCORRECT';
        const direction = answer.buff.value > 1 ? 'ENHANCED' : 'DEGRADED';
        const buffText = `${status}: ${answer.buff.type.toUpperCase()} ${direction}`;
        
        this.showBuffIndicator(buffText);
        this.addTerminalText(`${status}: ${answer.buff.type} modified by ${answer.buff.value}x`);
        
        this.isPaused = false;
    }
    
    showBuffIndicator(text) {
        const indicator = document.getElementById('buffIndicator');
        indicator.textContent = text;
        setTimeout(() => {
            indicator.textContent = '';
        }, 3000);
    }
    
    nextLevel() {
        this.level++;
        this.invaderGrid = new InvaderGrid();
        this.invaderGrid.speed = 1 + (this.level - 1) * 0.5;
        this.addTerminalText(`LEVEL ${this.level} INITIATED`);
        this.addTerminalText(`ENEMY SPEED INCREASED TO ${(1 + (this.level - 1) * 0.5).toFixed(1)}x`);
    }
    
    draw() {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        this.starField.draw();
        
        this.player.draw();
        this.invaderGrid.draw();
        
        this.bullets.forEach(bullet => bullet.draw());
        this.particles.forEach(particle => particle.draw());
        this.deathEffects.forEach(effect => effect.draw());
        
        this.drawTerminalUI();
        
        if (this.gameOver) {
            this.drawGameOverScreen();
        }
        
        this.screenShake.end();
    }
    
    drawTerminalUI() {
        ctx.fillStyle = '#00ff00';
        ctx.font = '12px monospace';
        ctx.shadowBlur = 5;
        ctx.shadowColor = '#00ff00';
        
        const terminalY = 20;
        
        ctx.fillText(`> SYSTEM_STATUS: ONLINE`, 10, terminalY);
        ctx.fillText(`> SCORE: ${this.score.toString().padStart(6, '0')}`, 10, terminalY + 20);
        ctx.fillText(`> LIVES: ${'█'.repeat(this.lives)}${'░'.repeat(3 - this.lives)}`, 10, terminalY + 40);
        ctx.fillText(`> LEVEL: ${this.level}`, 10, terminalY + 60);
        
        const buffsText = Object.entries(this.player.buffs)
            .filter(([key, value]) => value !== 1)
            .map(([key, value]) => `${key}:${value > 1 ? '▲' : '▼'}${value.toFixed(1)}x`)
            .join(' ');
        if (buffsText) {
            ctx.fillText(`> BUFFS: ${buffsText}`, 10, terminalY + 80);
        }
        
        ctx.font = '10px monospace';
        this.terminalText.forEach((line, index) => {
            ctx.globalAlpha = line.life;
            ctx.fillText(`> ${line.text}`, 10, canvas.height - 40 + index * 12);
        });
        ctx.globalAlpha = 1;
        
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, terminalY + 100);
        ctx.lineTo(canvas.width, terminalY + 100);
        ctx.stroke();
        
        ctx.shadowBlur = 0;
    }
    
    drawGameOverScreen() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#ff0000';
        ctx.font = 'bold 48px monospace';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#ff0000';
        ctx.fillText('▓▒░ SYSTEM FAILURE ░▒▓', canvas.width / 2, canvas.height / 2 - 60);
        
        ctx.fillStyle = '#ff6666';
        ctx.font = '20px monospace';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ff6666';
        ctx.fillText(`FINAL_SCORE: ${this.score}`, canvas.width / 2, canvas.height / 2 - 20);
        ctx.fillText(`LEVEL_REACHED: ${this.level}`, canvas.width / 2, canvas.height / 2 + 10);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = '16px monospace';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ff00';
        ctx.fillText('[PRESS RESTART TO REBOOT SYSTEM]', canvas.width / 2, canvas.height / 2 + 50);
        
        ctx.shadowBlur = 0;
        ctx.textAlign = 'left';
    }
    
    addTerminalText(text) {
        if (this.terminalText.length >= 3) {
            this.terminalText.shift();
        }
        this.terminalText.push({ text, life: 1 });
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('lives').textContent = this.lives;
        document.getElementById('level').textContent = this.level;
    }
    
    endGame() {
        this.gameOver = true;
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOver').classList.add('active');
    }
    
    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

function restartGame() {
    document.getElementById('gameOver').classList.remove('active');
    new Game();
}

new Game();