// Asset Manager is now in asset-manager.js

// Game Constants
const TILE_SIZE = 32;
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const PLAYER_SPEED = 2;

// Initialize Asset Manager
const assetManager = new AssetManager();

// Game State
const gameState = {
  currentMap: "starter",
  playerX: 400,
  playerY: 300,
  playerHP: 100,
  playerMaxHP: 100,
  playerLevel: 1,
  playerExp: 0,
  expToNextLevel: 100,
  inBattle: false,
  canMove: true,
  lastEncounterTime: 0,
  encounterCooldown: 10000, // Increased from 5000 to 10000
  playerDirection: "down",
  playerAnimation: 0,
  justRanAway: false, // Track if player just ran away
  runAwayProtectionTime: 0, // Extra protection after running
};

// Maps Data
const maps = {
  starter: {
    name: "Starter Village",
    width: 20,
    height: 15,
    tiles: [],
    npcs: [],
    connections: {
      right: "route1",
    },
    encounterRate: 0,
    tileset: "village",
  },
  route1: {
    name: "Route 1",
    width: 25,
    height: 15,
    tiles: [],
    npcs: [],
    connections: {
      left: "starter",
      right: "city1",
    },
    encounterRate: 0.008, // Decreased from 0.02
    difficulty: 1,
    tileset: "route",
  },
  city1: {
    name: "Code City",
    width: 22,
    height: 18,
    tiles: [],
    npcs: [],
    connections: {
      left: "route1",
      right: "route2",
    },
    encounterRate: 0,
    tileset: "city",
  },
  route2: {
    name: "Route 2",
    width: 28,
    height: 15,
    tiles: [],
    npcs: [],
    connections: {
      left: "city1",
      right: "city2",
    },
    encounterRate: 0.012, // Decreased from 0.03
    difficulty: 2,
    tileset: "route",
  },
  city2: {
    name: "Algorithm Town",
    width: 20,
    height: 16,
    tiles: [],
    npcs: [],
    connections: {
      left: "route2",
    },
    encounterRate: 0,
    tileset: "town",
  },
};

// Tile Definitions
const tileTypes = {
  grass: { color: "#228B22", texture: "grass", walkable: true },
  path: { color: "#D2691E", texture: "path", walkable: true },
  floor: { color: "#A9A9A9", texture: "floor", walkable: true },
  wall: { color: "#654321", texture: "wall", walkable: false },
  water: { color: "#4682B4", texture: "water", walkable: false },
  tree: { color: "#2E7D32", texture: "tree", walkable: false },
  connection: { color: "#FFD700", texture: "path", walkable: true },
  house: { color: "#8B4513", texture: "house", walkable: false },
};

// NPC Types
const npcTypes = [
  { 
    name: "Bug Hunter", 
    emoji: "🐞", 
    sprite: "npc1", 
    hp: 30, 
    damage: 8,
    attacks: ["Glitch Strike", "Bug Barrage", "Error Injection"]
  },
  { 
    name: "Code Monkey", 
    emoji: "🐵", 
    sprite: "npc2", 
    hp: 40, 
    damage: 10,
    attacks: ["Syntax Throw", "Variable Smash", "Loop Attack"]
  },
  { 
    name: "Script Kiddie", 
    emoji: "👶", 
    sprite: "npc3", 
    hp: 35, 
    damage: 9,
    attacks: ["Copy-Paste Crash", "Template Terror", "Noob Bomb"]
  },
  { 
    name: "Dev Ops", 
    emoji: "🔧", 
    sprite: "npc4", 
    hp: 45, 
    damage: 12,
    attacks: ["Pipeline Blast", "Deploy Strike", "Server Overload"]
  },
  { 
    name: "Data Miner", 
    emoji: "⛏️", 
    sprite: "npc5", 
    hp: 50, 
    damage: 11,
    attacks: ["SQL Injection", "Data Drain", "Cache Crush"]
  },
  { 
    name: "Cloud Architect", 
    emoji: "☁️", 
    sprite: "npc6", 
    hp: 55, 
    damage: 13,
    attacks: ["Cloud Crash", "Server Storm", "API Avalanche"]
  },
  { 
    name: "AI Master", 
    emoji: "🤖", 
    sprite: "npc7", 
    hp: 60, 
    damage: 15,
    attacks: ["Neural Network", "Algorithm Assault", "Model Mayhem"]
  },
];

// Player Attack Names
const playerAttacks = {
  easy: [
    { name: "Code Slash", damage: 15 },
    { name: "Debug Strike", damage: 15 },
    { name: "Syntax Hit", damage: 15 }
  ],
  medium: [
    { name: "Function Fury", damage: 25 },
    { name: "Array Assault", damage: 25 },
    { name: "Logic Blast", damage: 25 }
  ],
  hard: [
    { name: "Algorithm Annihilator", damage: 40 },
    { name: "Data Destructor", damage: 40 },
    { name: "Syntax Supremacy", damage: 40 }
  ]
};

// Programming Questions
const programmingQuestions = {
  easy: [
    {
      question: "What is the result of 2 + 3?",
      answer: "5",
      explanation: "Basic addition: 2 + 3 = 5",
    },
    {
      question: "Declare a variable named 'x' with value 10 in JavaScript",
      answer: "let x = 10",
      explanation: "Use 'let' to declare a variable",
    },
    {
      question: "What does 'if' statement do?",
      answer: "conditional",
      explanation: "It executes code based on a condition",
    },
    {
      question: "Complete: console.log('Hello');",
      answer: "console.log('Hello');",
      explanation: "This prints Hello to the console",
    },
  ],
  medium: [
    {
      question: "What is the output of: [1,2,3].map(x => x * 2)?",
      answer: "[2,4,6]",
      explanation: "map multiplies each element by 2",
    },
    {
      question: "Write a function that returns the sum of two numbers",
      answer: "function sum(a,b){return a+b}",
      explanation: "Function takes two parameters and returns their sum",
    },
    {
      question: "What is the time complexity of array lookup?",
      answer: "O(1)",
      explanation: "Direct array access is constant time",
    },
    {
      question: "What does '===' mean in JavaScript?",
      answer: "strict equality",
      explanation: "Checks both value and type",
    },
  ],
  hard: [
    {
      question:
        "What is the output of: setTimeout(() => console.log(1), 0); console.log(2);?",
      answer: "2 1",
      explanation: "setTimeout is async, so console.log(2) runs first",
    },
    {
      question: "Implement a quicksort function",
      answer:
        "function quicksort(arr){if(arr.length<2)return arr;const pivot=arr[0];const left=arr.slice(1).filter(x=>x<=pivot);const right=arr.slice(1).filter(x=>x>pivot);return[...quicksort(left),pivot,...quicksort(right)]}",
      explanation: "Recursive divide-and-conquer sorting algorithm",
    },
    {
      question: "What is the space complexity of merge sort?",
      answer: "O(n)",
      explanation: "Merge sort requires O(n) auxiliary space",
    },
    {
      question: "Explain closures in one sentence",
      answer: "function with access to outer scope",
      explanation:
        "A closure is a function that remembers variables from its outer scope",
    },
  ],
};

// Canvas Setup
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// Ensure canvas has focus for keyboard input
canvas.tabIndex = 1;
canvas.focus();

// Load Assets (now handled by asset-manager.js)
function loadAssets() {
  assetManager.loadAssets();
}

// Initialize maps with tiles
function initializeMaps() {
  Object.keys(maps).forEach((mapKey) => {
    const map = maps[mapKey];
    map.tiles = [];

    for (let y = 0; y < map.height; y++) {
      map.tiles[y] = [];
      for (let x = 0; x < map.width; x++) {
        if (y === 0 || y === map.height - 1 || x === 0 || x === map.width - 1) {
          map.tiles[y][x] = "wall";
        } else if (mapKey.includes("city") || mapKey === "starter") {
          map.tiles[y][x] = "floor";
        } else if (mapKey === "city2") {
          map.tiles[y][x] = "floor";
          // Add some trees for decoration
          if (Math.random() > 0.9 && (x < 3 || x > map.width - 4)) {
            map.tiles[y][x] = "tree";
          }
        } else {
          // Route tiles with more variety
          const rand = Math.random();
          if (rand > 0.85) {
            map.tiles[y][x] = "tree";
          } else if (rand > 0.7) {
            map.tiles[y][x] = "grass";
          } else {
            map.tiles[y][x] = "path";
          }
        }

        // Add houses in starter area
        if (
          mapKey === "starter" &&
          Math.random() > 0.85 &&
          x > 2 &&
          x < map.width - 3 &&
          y > 2 &&
          y < map.height - 3
        ) {
          map.tiles[y][x] = "house";
        }
      }
    }

    // Add connection points
    if (map.connections.left) {
      const midY = Math.floor(map.height / 2);
      for (let y = midY - 1; y <= midY + 1; y++) {
        if (y > 0 && y < map.height - 1) {
          map.tiles[y][0] = "connection";
        }
      }
    }

    if (map.connections.right) {
      const midY = Math.floor(map.height / 2);
      for (let y = midY - 1; y <= midY + 1; y++) {
        if (y > 0 && y < map.height - 1) {
          map.tiles[y][map.width - 1] = "connection";
        }
      }
    }
  });
}

// Player movement and input
const keys = {};

// Add event listeners to document to capture keys even if canvas loses focus
document.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  // Prevent default for arrow keys to avoid page scrolling
  if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }
});

document.addEventListener("keyup", (e) => {
  keys[e.key.toLowerCase()] = false;
});

// Also add canvas click to focus
canvas.addEventListener("click", () => {
  canvas.focus();
});

function updatePlayer() {
  if (!gameState.canMove || gameState.inBattle) return;

  const currentMap = maps[gameState.currentMap];
  const tileX = Math.floor(gameState.playerX / TILE_SIZE);
  const tileY = Math.floor(gameState.playerY / TILE_SIZE);

  let newX = gameState.playerX;
  let newY = gameState.playerY;
  let moving = false;

  // Debug: Check if any keys are pressed
  const activeKeys = Object.keys(keys).filter(key => keys[key]);
  if (activeKeys.length > 0 && gameState.canMove && !gameState.inBattle) {
    console.log("Active keys:", activeKeys);
  }

  if (keys["w"] || keys["arrowup"]) {
    newY -= PLAYER_SPEED;
    gameState.playerDirection = "up";
    moving = true;
  }
  if (keys["s"] || keys["arrowdown"]) {
    newY += PLAYER_SPEED;
    gameState.playerDirection = "down";
    moving = true;
  }
  if (keys["a"] || keys["arrowleft"]) {
    newX -= PLAYER_SPEED;
    gameState.playerDirection = "left";
    moving = true;
  }
  if (keys["d"] || keys["arrowright"]) {
    newX += PLAYER_SPEED;
    gameState.playerDirection = "right";
    moving = true;
  }

  // Animate player when moving
  if (moving) {
    gameState.playerAnimation = (gameState.playerAnimation + 1) % 60;
  }

  // Check collision
  const newTileX = Math.floor(newX / TILE_SIZE);
  const newTileY = Math.floor(newY / TILE_SIZE);

  if (
    newTileX >= 0 &&
    newTileX < currentMap.width &&
    newTileY >= 0 &&
    newTileY < currentMap.height
  ) {
    const tile = currentMap.tiles[newTileY][newTileX];
    const tileData = tileTypes[tile];

    if (tileData && tileData.walkable) {
      gameState.playerX = newX;
      gameState.playerY = newY;

      // Check map connections
      if (newTileX === 0 && currentMap.connections.left) {
        transitionMap(currentMap.connections.left, "right");
      } else if (
        newTileX === currentMap.width - 1 &&
        currentMap.connections.right
      ) {
        transitionMap(currentMap.connections.right, "left");
      }

      // Check for random encounters with reduced rate and run protection
      const currentTime = Date.now();
      const timeSinceEncounter = currentTime - gameState.lastEncounterTime;
      const encounterMultiplier = gameState.justRanAway ? 0.1 : 1.0; // 90% reduction after running
      
      if (
        currentMap.encounterRate > 0 &&
        timeSinceEncounter > gameState.encounterCooldown &&
        (!gameState.justRanAway || timeSinceEncounter > gameState.runAwayProtectionTime)
      ) {
        if (Math.random() < currentMap.encounterRate * encounterMultiplier) {
          startRandomEncounter(currentMap.difficulty);
          gameState.justRanAway = false;
        }
      }
    }
  }
}

function transitionMap(newMap, fromDirection) {
  gameState.currentMap = newMap;
  const map = maps[newMap];

  if (fromDirection === "left") {
    gameState.playerX = TILE_SIZE * 2;
  } else if (fromDirection === "right") {
    gameState.playerX = (map.width - 2) * TILE_SIZE;
  }

  gameState.playerY = Math.floor(map.height / 2) * TILE_SIZE;
  updateLocationDisplay();
}

// Battle System
function startRandomEncounter(difficulty) {
  gameState.inBattle = true;
  gameState.canMove = false;
  gameState.lastEncounterTime = Date.now();

  const npcType =
    npcTypes[
      Math.min(difficulty + Math.floor(Math.random() * 2), npcTypes.length - 1)
    ];
  const scaledHP = npcType.hp + difficulty * 10;
  const scaledDamage = npcType.damage + difficulty * 3;

  gameState.currentEnemy = {
    name: npcType.name,
    emoji: npcType.emoji,
    sprite: npcType.sprite,
    hp: scaledHP,
    maxHP: scaledHP,
    damage: scaledDamage,
    attacks: npcType.attacks,
  };

  showBattleScreen();
  
  // Switch to battle music
  soundManager.stopMusic(true); // Fade out main music
  setTimeout(() => {
    soundManager.playMusic('battle-music', true); // Fade in battle music
  }, 500);
}

function showBattleScreen() {
  document.getElementById("world-container").classList.add("hidden");
  document.getElementById("battle-screen").classList.remove("hidden");

  // Set battle background as fallback if CSS doesn't work
  const battleScreen = document.getElementById("battle-screen");
  const bgImage = assetManager.getImage("battle-background");
  if (bgImage && !battleScreen.style.backgroundImage) {
    battleScreen.style.background = `url('${bgImage.src}') no-repeat center center`;
    battleScreen.style.backgroundSize = 'cover';
  }

  // Use emoji or sprite for enemy
  const enemySprite = document.getElementById("enemy-sprite");
  const img = assetManager.getImage(gameState.currentEnemy.sprite);
  if (img) {
    enemySprite.innerHTML = `<img src="${img.src}" style="width: 120px; height: 120px; image-rendering: pixelated;">`;
  } else {
    enemySprite.textContent = gameState.currentEnemy.emoji;
  }

  // Use emoji or sprite for player
  const playerSprite = document.getElementById("player-sprite");
  const playerImg = assetManager.getImage("player");
  if (playerImg) {
    playerSprite.innerHTML = `<img src="${playerImg.src}" style="width: 120px; height: 120px; image-rendering: pixelated;">`;
  } else {
    playerSprite.textContent = "🧙";
  }

  document.getElementById("enemy-name").textContent = gameState.currentEnemy.name;

  updateBattleUI();
  updateAttackButtons();
  
  // Show battle start message
  setTimeout(() => {
    showMessage(`A wild ${gameState.currentEnemy.name} appeared!`);
  }, 500);
}

function updateBattleUI() {
  // Update player HP
  document.getElementById("player-hp").textContent = Math.max(
    0,
    gameState.playerHP,
  );
  document.getElementById("player-max-hp").textContent = gameState.playerMaxHP;
  document.getElementById("player-level-display").textContent = gameState.playerLevel;
  
  const playerHealthPercent =
    (gameState.playerHP / gameState.playerMaxHP) * 100;
  const playerHealthBar = document.getElementById("player-battle-health");
  playerHealthBar.style.width = Math.max(0, playerHealthPercent) + "%";
  
  // Change health bar color based on HP percentage
  if (playerHealthPercent > 50) {
    playerHealthBar.style.background = "linear-gradient(90deg, #4caf50, #8bc34a)";
  } else if (playerHealthPercent > 20) {
    playerHealthBar.style.background = "linear-gradient(90deg, #ff9800, #ffc107)";
  } else {
    playerHealthBar.style.background = "linear-gradient(90deg, #ff4444, #ff6666)";
  }
  
  // Update player EXP bar
  const expPercent = (gameState.playerExp / gameState.expToNextLevel) * 100;
  document.getElementById("battle-exp-fill").style.width = expPercent + "%";

  // Update enemy HP and level
  document.getElementById("enemy-hp").textContent = Math.max(
    0,
    gameState.currentEnemy.hp,
  );
  document.getElementById("enemy-max-hp").textContent =
    gameState.currentEnemy.maxHP;
  document.getElementById("enemy-level").textContent = 
    Math.max(1, gameState.currentMap?.difficulty || 1);
    
  const enemyHealthPercent =
    (gameState.currentEnemy.hp / gameState.currentEnemy.maxHP) * 100;
  const enemyHealthBar = document.getElementById("enemy-battle-health");
  enemyHealthBar.style.width = Math.max(0, enemyHealthPercent) + "%";
  
  // Change enemy health bar color
  if (enemyHealthPercent > 50) {
    enemyHealthBar.style.background = "linear-gradient(90deg, #4caf50, #8bc34a)";
  } else if (enemyHealthPercent > 20) {
    enemyHealthBar.style.background = "linear-gradient(90deg, #ff9800, #ffc107)";
  } else {
    enemyHealthBar.style.background = "linear-gradient(90deg, #ff4444, #ff6666)";
  }
}

function showQuestionModal(difficulty) {
  document.getElementById("question-modal").classList.remove("hidden");
  document.getElementById("battle-buttons").classList.add("hidden");

  const questions = programmingQuestions[difficulty];
  const question = questions[Math.floor(Math.random() * questions.length)];

  document.getElementById("question-text").textContent = question.question;
  gameState.currentQuestion = question;
  gameState.questionDifficulty = difficulty;
}

function handleAnswer() {
  const answer = document
    .getElementById("answer-input")
    .value.trim()
    .toLowerCase();
  const correctAnswer = gameState.currentQuestion.answer.toLowerCase();

  let damage = 0;
  let attackName = "";
  
  if (
    answer === correctAnswer ||
    answer.includes(correctAnswer.split(" ")[0])
  ) {
    // Correct answer - get random attack name for this difficulty
    const attacks = playerAttacks[gameState.questionDifficulty];
    const selectedAttack = attacks[Math.floor(Math.random() * attacks.length)];
    attackName = selectedAttack.name;
    damage = selectedAttack.damage;

    showMessage(`Coder used ${attackName}!`);
    gameState.currentEnemy.hp -= damage;
    addAttackEffect("player", attackName, damage);
    
    // Show damage message after effect
    setTimeout(() => {
      showMessage(`It dealt ${damage} damage!`);
    }, 800);

    if (gameState.currentEnemy.hp <= 0) {
      setTimeout(() => winBattle(), 2000);
      return;
    }
  } else {
    // Wrong answer - player takes damage
    damage = 5;
    attackName = "Recoil";
    showMessage(`Wrong! ${gameState.currentQuestion.explanation}`);
    gameState.playerHP -= damage;
    addAttackEffect("enemy", attackName, damage);
    
    // Show damage message after effect
    setTimeout(() => {
      showMessage(`Coder took ${damage} damage from the failed attack!`);
    }, 800);
    
    updateBattleUI();
    
    // Check if player fainted
    if (gameState.playerHP <= 0) {
      setTimeout(() => loseBattle(), 2000);
      return;
    }
  }

  document.getElementById("question-modal").classList.add("hidden");
  document.getElementById("battle-buttons").classList.remove("hidden");
  document.getElementById("answer-input").value = "";

  // Only trigger enemy attack if both player and enemy are still alive
  if (gameState.currentEnemy.hp > 0 && gameState.playerHP > 0) {
    setTimeout(() => enemyAttack(), 1500);
  }
}

function enemyAttack() {
  const damage = gameState.currentEnemy.damage + Math.floor(Math.random() * 5);
  const attackNames = gameState.currentEnemy.attacks;
  const attackName = attackNames[Math.floor(Math.random() * attackNames.length)];
  
  gameState.playerHP -= damage;
  updateBattleUI();
  
  showMessage(`Wild ${gameState.currentEnemy.name} used ${attackName}!`);
  addAttackEffect("enemy", attackName, damage);
  
  // Show damage message after effect
  setTimeout(() => {
    showMessage(`It dealt ${damage} damage!`);
  }, 800);

  if (gameState.playerHP <= 0) {
    setTimeout(() => loseBattle(), 2000);
  }
}

function winBattle() {
  const expGain =
    50 +
    (gameState.questionDifficulty === "medium" ? 25 : 0) +
    (gameState.questionDifficulty === "hard" ? 50 : 0);
  gameState.playerExp += expGain;

  while (gameState.playerExp >= gameState.expToNextLevel) {
    gameState.playerExp -= gameState.expToNextLevel;
    gameState.playerLevel++;
    gameState.playerMaxHP += 20;
    gameState.playerHP = gameState.playerMaxHP;
    gameState.expToNextLevel = gameState.playerLevel * 100;
  }

  showMessage(`Wild ${gameState.currentEnemy.name} fainted! ${expGain} EXP gained!`);
  updatePlayerStats();

  setTimeout(() => {
    document.getElementById("battle-screen").classList.add("hidden");
    document.getElementById("world-container").classList.remove("hidden");
    gameState.inBattle = false;
    gameState.canMove = true;
    
    // Switch back to main music
    soundManager.stopMusic(true); // Fade out battle music
    setTimeout(() => {
      soundManager.playMusic('main-music', true); // Fade in main music
    }, 500);
  }, 2500);
}

function loseBattle() {
  showMessage(`Coder has no more will to fight!`);
  gameState.playerHP = Math.floor(gameState.playerMaxHP * 0.5);

  setTimeout(() => {
    showMessage(`Coder whited out!`);
  }, 1500);

  setTimeout(() => {
    document.getElementById("battle-screen").classList.add("hidden");
    document.getElementById("world-container").classList.remove("hidden");
    gameState.inBattle = false;
    gameState.canMove = true;
    gameState.currentMap = "starter";
    gameState.playerX = 400;
    gameState.playerY = 300;
    updateLocationDisplay();
    
    // Switch back to main music
    soundManager.stopMusic(true); // Fade out battle music
    setTimeout(() => {
      soundManager.playMusic('main-music', true); // Fade in main music
    }, 500);
  }, 3000);
}

function runFromBattle() {
  if (Math.random() > 0.5) {
    showMessage("Got away safely!");
    gameState.justRanAway = true;
    gameState.runAwayProtectionTime = 15000; // 15 seconds of protection
    gameState.lastEncounterTime = Date.now();
    
    setTimeout(() => {
      document.getElementById("battle-screen").classList.add("hidden");
      document.getElementById("world-container").classList.remove("hidden");
      gameState.inBattle = false;
      gameState.canMove = true;
      
      // Switch back to main music
      soundManager.stopMusic(true); // Fade out battle music
      setTimeout(() => {
        soundManager.playMusic('main-music', true); // Fade in main music
      }, 500);
    }, 1500);
  } else {
    showMessage("Can't escape!");
    setTimeout(() => enemyAttack(), 1500);
  }
}

function showMessage(message) {
  const battleText = document.getElementById("battle-text");
  battleText.textContent = message;
  
  // Add typing effect for more authentic Pokemon feel
  battleText.style.opacity = "0";
  setTimeout(() => {
    battleText.style.transition = "opacity 0.2s ease-in";
    battleText.style.opacity = "1";
  }, 50);
}

function addAttackEffect(attacker, attackName, damage) {
  // Create damage number effect
  const effect = document.createElement("div");
  effect.style.cssText = `
    position: absolute;
    top: ${attacker === "player" ? "25%" : "65%"};
    left: ${attacker === "player" ? "65%" : "35%"};
    color: #ff3333;
    font-size: 28px;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
    animation: pokemonDamageEffect 1.5s ease-out forwards;
    z-index: 1000;
    pointer-events: none;
    font-family: 'Courier New', monospace;
  `;
  effect.textContent = `-${damage}`;
  
  // Add visual attack sprite
  const attackSprite = document.createElement("img");
  const effectType = attackName.toLowerCase().includes("slash") ? "slash" : 
                    attackName.toLowerCase().includes("fury") || attackName.toLowerCase().includes("blast") ? "blast" : 
                    attackName.toLowerCase().includes("algorithm") || attackName.toLowerCase().includes("syntax") ? "magic" : "slash";
  
  attackSprite.src = `assets/battle/effect-${effectType}.png`;
  attackSprite.style.cssText = `
    position: absolute;
    top: ${attacker === "player" ? "20%" : "60%"};
    left: ${attacker === "player" ? "60%" : "40%"};
    width: 64px;
    height: 64px;
    animation: attackSpriteEffect 0.8s ease-out forwards;
    z-index: 999;
    pointer-events: none;
    image-rendering: pixelated;
  `;
  
  // Add Pokemon-style attack animations
  if (!document.getElementById("pokemon-attack-animations")) {
    const style = document.createElement("style");
    style.id = "pokemon-attack-animations";
    style.textContent = `
      @keyframes pokemonDamageEffect {
        0% {
          opacity: 0;
          transform: scale(0.5) translateY(0px);
        }
        25% {
          opacity: 1;
          transform: scale(1.3) translateY(-10px);
        }
        50% {
          transform: scale(1.1) translateY(-25px);
        }
        100% {
          opacity: 0;
          transform: scale(0.9) translateY(-40px);
        }
      }
      
      @keyframes attackSpriteEffect {
        0% {
          opacity: 0;
          transform: scale(0.2) rotate(0deg);
        }
        50% {
          opacity: 1;
          transform: scale(1.5) rotate(180deg);
        }
        100% {
          opacity: 0;
          transform: scale(0.8) rotate(360deg) translateY(-20px);
        }
      }
      
      @keyframes pokemonHitFlash {
        0%, 100% { opacity: 1; }
        10%, 30%, 50%, 70%, 90% { opacity: 0.2; }
        20%, 40%, 60%, 80% { opacity: 1; }
      }
      
      @keyframes pokemonScreenShake {
        0%, 100% { transform: translate(0, 0); }
        10% { transform: translate(-5px, -5px); }
        20% { transform: translate(5px, -5px); }
        30% { transform: translate(-5px, 5px); }
        40% { transform: translate(5px, 5px); }
        50% { transform: translate(-3px, -3px); }
        60% { transform: translate(3px, -3px); }
        70% { transform: translate(-3px, 3px); }
        80% { transform: translate(3px, 3px); }
      }
      
      @keyframes pokemonAttackBounce {
        0%, 100% { transform: translateX(0) scale(1); }
        25% { transform: translateX(-30px) scale(0.9); }
        50% { transform: translateX(30px) scale(1.1); }
        75% { transform: translateX(-15px) scale(0.95); }
      }
      
      .pokemon-hit-flash {
        animation: pokemonHitFlash 0.5s ease-in-out;
      }
      
      .pokemon-screen-shake {
        animation: pokemonScreenShake 0.4s ease-in-out;
      }
      
      .pokemon-attack-bounce {
        animation: pokemonAttackBounce 0.6s ease-in-out;
      }
    `;
    document.head.appendChild(style);
  }
  
  // Add effects to battle scene
  const battleScene = document.getElementById("battle-scene");
  battleScene.appendChild(effect);
  battleScene.appendChild(attackSprite);
  
  // Screen shake
  battleScene.classList.add("pokemon-screen-shake");
  setTimeout(() => {
    battleScene.classList.remove("pokemon-screen-shake");
  }, 400);
  
  // Attacker animation
  const attackerElement = attacker === "player" ? 
    document.querySelector(".player-container .pokemon-sprite") : 
    document.querySelector(".enemy-container .pokemon-sprite");
  
  attackerElement.classList.add("pokemon-attack-bounce");
  setTimeout(() => {
    attackerElement.classList.remove("pokemon-attack-bounce");
  }, 600);
  
  // Target flash
  const targetElement = attacker === "player" ? 
    document.querySelector(".enemy-container .pokemon-sprite") : 
    document.querySelector(".player-container .pokemon-sprite");
  
  targetElement.classList.add("pokemon-hit-flash");
  setTimeout(() => {
    targetElement.classList.remove("pokemon-hit-flash");
  }, 500);
  
  // Remove effects after animation
  setTimeout(() => {
    effect.remove();
    attackSprite.remove();
  }, 1500);
}

// UI Updates
function updateLocationDisplay() {
  document.getElementById("current-location").textContent =
    maps[gameState.currentMap].name;
}

function updatePlayerStats() {
  document.getElementById("player-level").textContent = gameState.playerLevel;
  const healthPercent = (gameState.playerHP / gameState.playerMaxHP) * 100;
  document.getElementById("health-fill").style.width = healthPercent + "%";
  const expPercent = (gameState.playerExp / gameState.expToNextLevel) * 100;
  document.getElementById("exp-fill").style.width = expPercent + "%";
}

// Enhanced Rendering
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const currentMap = maps[gameState.currentMap];

  // Draw tiles with textures
  for (let y = 0; y < currentMap.height; y++) {
    for (let x = 0; x < currentMap.width; x++) {
      const tile = currentMap.tiles[y][x];
      const tileData = tileTypes[tile];

      // Try to load texture image, fallback to generated default, then color
      const textureImage = assetManager.getImage(`tiles_${tile}`);
      if (textureImage) {
        // Custom or generated asset available
        ctx.drawImage(
          textureImage,
          x * TILE_SIZE,
          y * TILE_SIZE,
          TILE_SIZE,
          TILE_SIZE,
        );
      } else {
        // Final fallback to colored rectangles
        ctx.fillStyle = tileData ? tileData.color : "#2d4a2b";
        ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }
  }

  // Draw grid lines (optional, for debugging)
  ctx.strokeStyle = "rgba(0, 0, 0, 0.1)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= currentMap.width; x++) {
    ctx.beginPath();
    ctx.moveTo(x * TILE_SIZE, 0);
    ctx.lineTo(x * TILE_SIZE, currentMap.height * TILE_SIZE);
    ctx.stroke();
  }
  for (let y = 0; y <= currentMap.height; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * TILE_SIZE);
    ctx.lineTo(currentMap.width * TILE_SIZE, y * TILE_SIZE);
    ctx.stroke();
  }

  // Draw player with sprite or fallback
  const playerImage = assetManager.getImage("player");
  if (playerImage) {
    // Draw custom or generated sprite
    ctx.drawImage(
      playerImage,
      gameState.playerX - 16,
      gameState.playerY - 16,
      32,
      32,
    );

    // Draw direction indicator for better visual feedback
    ctx.fillStyle = "rgba(255, 255, 0, 0.7)";
    switch (gameState.playerDirection) {
      case "up":
        ctx.fillRect(gameState.playerX - 2, gameState.playerY - 18, 4, 4);
        break;
      case "down":
        ctx.fillRect(gameState.playerX - 2, gameState.playerY + 14, 4, 4);
        break;
      case "left":
        ctx.fillRect(gameState.playerX - 18, gameState.playerY - 2, 4, 4);
        break;
      case "right":
        ctx.fillRect(gameState.playerX + 14, gameState.playerY - 2, 4, 4);
        break;
    }
  } else {
    // Final fallback to animated rectangle
    const animOffset = Math.sin(gameState.playerAnimation * 0.1) * 2;
    ctx.fillStyle = "#FF6B6B";
    ctx.fillRect(
      gameState.playerX - 12,
      gameState.playerY - 12 + animOffset,
      24,
      24,
    );
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(
      gameState.playerX - 8,
      gameState.playerY - 8 + animOffset,
      16,
      16,
    );

    // Draw direction indicator
    ctx.fillStyle = "#000";
    switch (gameState.playerDirection) {
      case "up":
        ctx.fillRect(
          gameState.playerX - 2,
          gameState.playerY - 12 + animOffset,
          4,
          4,
        );
        break;
      case "down":
        ctx.fillRect(
          gameState.playerX - 2,
          gameState.playerY + 8 + animOffset,
          4,
          4,
        );
        break;
      case "left":
        ctx.fillRect(
          gameState.playerX - 12,
          gameState.playerY - 2 + animOffset,
          4,
          4,
        );
        break;
      case "right":
        ctx.fillRect(
          gameState.playerX + 8,
          gameState.playerY - 2 + animOffset,
          4,
          4,
        );
        break;
    }
  }
}

// Game Loop
function gameLoop() {
  updatePlayer();
  render();
  requestAnimationFrame(gameLoop);
}

// Update button text with random attack names
function updateAttackButtons() {
  const easyAttack = playerAttacks.easy[Math.floor(Math.random() * playerAttacks.easy.length)];
  const mediumAttack = playerAttacks.medium[Math.floor(Math.random() * playerAttacks.medium.length)];
  
  document.getElementById("attack-btn").textContent = `${easyAttack.name} (Easy)`;
  document.getElementById("heavy-attack-btn").textContent = `${mediumAttack.name} (Medium)`;
}

// Event Listeners
document.getElementById("attack-btn").addEventListener("click", () => {
  showQuestionModal("easy");
});

document.getElementById("heavy-attack-btn").addEventListener("click", () => {
  showQuestionModal("medium");
});

document.getElementById("run-btn").addEventListener("click", runFromBattle);

document
  .getElementById("submit-answer")
  .addEventListener("click", handleAnswer);

document.getElementById("cancel-attack").addEventListener("click", () => {
  document.getElementById("question-modal").classList.add("hidden");
  document.getElementById("battle-buttons").classList.remove("hidden");
  document.getElementById("answer-input").value = "";
});

document.getElementById("answer-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleAnswer();
  }
});

// Initialize Game
async function initGame() {
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  loadAssets();
  initializeMaps();
  updateLocationDisplay();
  updatePlayerStats();
  
  // Load sounds
  await soundManager.loadAllSounds();
  
  // Set up sound controls
  setupSoundControls();
  
  // Resume audio context (needed for some browsers)
  document.addEventListener('click', () => {
    soundManager.resumeAudioContext();
  }, { once: true });

  // Start game loop after a short delay to ensure assets are loading
  setTimeout(() => {
    // Start background music
    soundManager.playMusic('main-music');
    gameLoop();
  }, 100);
}

// Asset Loading Instructions
function showAssetInstructions() {
  console.log(`
╔══════════════════════════════════════════════════════════════════════════════╗
║                      DEFAULT ASSET SYSTEM ACTIVATED                        ║
╚══════════════════════════════════════════════════════════════════════════════╝

🎮 CURRENT STATUS: Using generated default assets
✅ All sprites and tiles are created procedurally
✅ No external files required to play
✅ Professional pixel art generated automatically

📁 OPTIONAL CUSTOM ASSETS:
assets/
├── sprites/
│   ├── player.png     (32x32 character sprite)
│   ├── npc1.png       (Bug Hunter sprite)
│   ├── npc2.png       (Code Monkey sprite)
│   ├── npc3.png       (Script Kiddie sprite)
│   ├── npc4.png       (Dev Ops sprite)
│   ├── npc5.png       (Data Miner sprite)
│   ├── npc6.png       (Cloud Architect sprite)
│   └── npc7.png       (AI Master sprite)
└── tiles/
    ├── grass.png      (32x32 grass tile)
    ├── path.png       (32x32 path tile)
    ├── floor.png      (32x32 floor tile)
    ├── wall.png       (32x32 wall tile)
    ├── water.png      (32x32 water tile)
    ├── tree.png       (32x32 tree tile)
    └── house.png      (32x32 house tile)

🔄 ASSET SYSTEM:
✅ DEFAULT: Generated procedural pixel art (current)
🔄 CUSTOM: Replace with your own PNG files
🔄 HYBRID: Mix default and custom assets

🎨 DEFAULT ASSETS FEATURES:
• 7 Unique NPC sprites with distinct colors
• Animated player character
• 7 Different tile textures
• Procedural patterns for variety
• Pixel-perfect 32x32 resolution
• No loading delays

📥 HOW TO USE CUSTOM ASSETS:
1. Create folders: assets/sprites/ and assets/tiles/
2. Add your PNG files (32x32 recommended)
3. Refresh browser
4. Game will use custom assets automatically
5. Missing files will use defaults

💡 PRO TIP: The game looks great with defaults!
Only add custom assets if you want to personalize it.
`);
}

// Set up sound controls
function setupSoundControls() {
  const muteBtn = document.getElementById('mute-btn');
  const volumeSlider = document.getElementById('volume-slider');
  
  // Mute button
  muteBtn.addEventListener('click', () => {
    const isMuted = soundManager.toggleMute();
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
  });
  
  // Volume slider
  volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    soundManager.setMusicVolume(volume);
  });
  
  // Set initial volume
  soundManager.setMusicVolume(0.5);
}

// Start the game when page loads
window.addEventListener("load", () => {
  initGame();
  showAssetInstructions();
});
