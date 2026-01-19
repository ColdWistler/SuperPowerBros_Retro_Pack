// Default Asset Generator
class DefaultAssetGenerator {
    constructor() {
        this.assets = {};
        this.generateAllAssets();
    }
    
    generateAllAssets() {
        this.generatePlayerSprite();
        this.generateNPCSprites();
        this.generateTileTextures();
    }
    
    // Generate procedural pixel art sprites
    generatePixelArt(ctx, pixels, scale = 1) {
        const width = pixels[0].length;
        const height = pixels.length;
        
        ctx.imageSmoothingEnabled = false;
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                if (pixels[y][x]) {
                    ctx.fillStyle = pixels[y][x];
                    ctx.fillRect(x * scale, y * scale, scale, scale);
                }
            }
        }
    }
    
    generatePlayerSprite() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        // Player sprite pixel art
        const playerPixels = [
            [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
            [0,0,0,1,1,2,2,2,2,2,2,1,1,0,0,0],
            [0,0,1,2,2,3,3,3,3,3,3,2,2,1,0,0],
            [0,1,2,3,3,4,4,4,4,4,4,3,3,2,1,0],
            [0,1,2,3,3,4,4,4,4,4,4,3,3,2,1,0],
            [0,1,2,3,3,4,4,4,4,4,4,3,3,2,1,0],
            [0,1,2,3,3,4,4,4,4,4,4,3,3,2,1,0],
            [0,1,2,3,3,4,4,4,4,4,4,3,3,2,1,0],
            [0,1,2,3,3,4,4,4,4,4,4,3,3,2,1,0],
            [0,0,1,2,2,5,5,5,5,5,5,2,2,1,0,0],
            [0,0,0,1,1,5,5,5,5,5,5,1,1,0,0,0],
            [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
            [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
            [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
            [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
            [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0]
        ];
        
        const colors = {
            0: 'transparent',
            1: '#8B4513', // Brown (hair)
            2: '#FDBCB4', // Skin color
            3: '#FF6B6B', // Red shirt
            4: '#FF4444', // Darker red
            5: '#4169E1', // Blue pants
            6: '#1E90FF'  // Lighter blue
        };
        
        // Map pixel data to colors
        const coloredPixels = playerPixels.map(row => 
            row.map(pixel => colors[pixel] || 'transparent')
        );
        
        ctx.clearRect(0, 0, 32, 32);
        this.generatePixelArt(ctx, coloredPixels, 2);
        
        this.assets.player = canvas;
    }
    
    generateNPCSprites() {
        // Bug Hunter
        const npc1 = this.createNPCSprite('#228B22', '#FFD700', '#8B4513');
        this.assets.npc1 = npc1;
        
        // Code Monkey
        const npc2 = this.createNPCSprite('#8B4513', '#654321', '#D2691E');
        this.assets.npc2 = npc2;
        
        // Script Kiddie
        const npc3 = this.createNPCSprite('#FF69B4', '#FFB6C1', '#FF1493');
        this.assets.npc3 = npc3;
        
        // Dev Ops
        const npc4 = this.createNPCSprite('#4169E1', '#1E90FF', '#000080');
        this.assets.npc4 = npc4;
        
        // Data Miner
        const npc5 = this.createNPCSprite('#FFD700', '#FFA500', '#FF8C00');
        this.assets.npc5 = npc5;
        
        // Cloud Architect
        const npc6 = this.createNPCSprite('#87CEEB', '#B0E0E6', '#4682B4');
        this.assets.npc6 = npc6;
        
        // AI Master
        const npc7 = this.createNPCSprite('#9400D3', '#8A2BE2', '#4B0082');
        this.assets.npc7 = npc7;
    }
    
    createNPCSprite(primaryColor, secondaryColor, accentColor) {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        // Create a simple character shape
        ctx.imageSmoothingEnabled = false;
        
        // Head
        ctx.fillStyle = '#FDBCB4';
        ctx.fillRect(12, 4, 8, 8);
        
        // Hair/Top
        ctx.fillStyle = primaryColor;
        ctx.fillRect(10, 2, 12, 6);
        
        // Body
        ctx.fillStyle = secondaryColor;
        ctx.fillRect(10, 12, 12, 12);
        
        // Arms
        ctx.fillStyle = primaryColor;
        ctx.fillRect(6, 12, 4, 8);
        ctx.fillRect(22, 12, 4, 8);
        
        // Legs
        ctx.fillStyle = accentColor;
        ctx.fillRect(10, 24, 4, 6);
        ctx.fillRect(18, 24, 4, 6);
        
        // Eyes
        ctx.fillStyle = '#000';
        ctx.fillRect(14, 7, 2, 2);
        ctx.fillRect(16, 7, 2, 2);
        
        return canvas;
    }
    
    generateTileTextures() {
        this.assets.tiles_grass = this.createGrassTile();
        this.assets.tiles_path = this.createPathTile();
        this.assets.tiles_floor = this.createFloorTile();
        this.assets.tiles_wall = this.createWallTile();
        this.assets.tiles_water = this.createWaterTile();
        this.assets.tiles_tree = this.createTreeTile();
        this.assets.tiles_house = this.createHouseTile();
    }
    
    createGrassTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // Base grass color
        ctx.fillStyle = '#228B22';
        ctx.fillRect(0, 0, 32, 32);
        
        // Add grass texture
        ctx.fillStyle = '#2E7D32';
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * 32;
            const y = Math.random() * 32;
            const size = Math.random() * 2 + 1;
            ctx.fillRect(x, y, size, size);
        }
        
        // Add lighter patches
        ctx.fillStyle = '#32CD32';
        for (let i = 0; i < 10; i++) {
            const x = Math.random() * 32;
            const y = Math.random() * 32;
            const size = Math.random() * 3 + 1;
            ctx.fillRect(x, y, size, size);
        }
        
        return canvas;
    }
    
    createPathTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // Base path color
        ctx.fillStyle = '#D2691E';
        ctx.fillRect(0, 0, 32, 32);
        
        // Add dirt texture
        ctx.fillStyle = '#8B4513';
        for (let i = 0; i < 15; i++) {
            const x = Math.random() * 32;
            const y = Math.random() * 32;
            const size = Math.random() * 2 + 1;
            ctx.fillRect(x, y, size, size);
        }
        
        // Add stones
        ctx.fillStyle = '#696969';
        for (let i = 0; i < 8; i++) {
            const x = Math.random() * 32;
            const y = Math.random() * 32;
            const size = Math.random() * 2 + 1;
            ctx.fillRect(x, y, size, size);
        }
        
        return canvas;
    }
    
    createFloorTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // Base floor color
        ctx.fillStyle = '#A9A9A9';
        ctx.fillRect(0, 0, 32, 32);
        
        // Add stone pattern
        ctx.strokeStyle = '#808080';
        ctx.lineWidth = 1;
        
        // Create stone-like divisions
        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(16, 32);
        ctx.moveTo(0, 16);
        ctx.lineTo(32, 16);
        ctx.stroke();
        
        // Add texture
        ctx.fillStyle = '#696969';
        for (let i = 0; i < 10; i++) {
            const x = Math.random() * 32;
            const y = Math.random() * 32;
            const size = Math.random() * 2 + 1;
            ctx.fillRect(x, y, size, size);
        }
        
        return canvas;
    }
    
    createWallTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // Base wall color
        ctx.fillStyle = '#654321';
        ctx.fillRect(0, 0, 32, 32);
        
        // Add brick pattern
        ctx.strokeStyle = '#4A3018';
        ctx.lineWidth = 2;
        
        // Horizontal lines
        for (let y = 8; y < 32; y += 8) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(32, y);
            ctx.stroke();
        }
        
        // Vertical lines (offset pattern)
        for (let x = 8; x < 32; x += 8) {
            for (let y = 0; y < 32; y += 16) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + 8);
                ctx.stroke();
            }
        }
        
        return canvas;
    }
    
    createWaterTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // Base water color
        ctx.fillStyle = '#4682B4';
        ctx.fillRect(0, 0, 32, 32);
        
        // Add wave effect
        ctx.fillStyle = '#5F9EA0';
        for (let i = 0; i < 5; i++) {
            const y = i * 6 + 2;
            ctx.beginPath();
            for (let x = 0; x <= 32; x += 2) {
                const waveY = y + Math.sin(x * 0.3) * 2;
                if (x === 0) {
                    ctx.moveTo(x, waveY);
                } else {
                    ctx.lineTo(x, waveY);
                }
            }
            ctx.lineTo(32, y + 4);
            ctx.lineTo(0, y + 4);
            ctx.fill();
        }
        
        return canvas;
    }
    
    createTreeTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // Transparent background
        ctx.clearRect(0, 0, 32, 32);
        
        // Tree trunk
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(12, 20, 8, 12);
        
        // Tree leaves (3 layers)
        ctx.fillStyle = '#228B22';
        
        // Bottom layer
        ctx.fillRect(4, 12, 24, 12);
        // Middle layer
        ctx.fillRect(6, 6, 20, 10);
        // Top layer
        ctx.fillRect(10, 2, 12, 8);
        
        // Add some texture
        ctx.fillStyle = '#2E7D32';
        ctx.fillRect(8, 8, 4, 4);
        ctx.fillRect(18, 10, 4, 4);
        ctx.fillRect(12, 14, 6, 4);
        
        return canvas;
    }
    
    createHouseTile() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        ctx.imageSmoothingEnabled = false;
        
        // House base
        ctx.fillStyle = '#CD853F';
        ctx.fillRect(4, 12, 24, 20);
        
        // Roof
        ctx.fillStyle = '#8B0000';
        ctx.beginPath();
        ctx.moveTo(2, 12);
        ctx.lineTo(16, 2);
        ctx.lineTo(30, 12);
        ctx.fill();
        
        // Door
        ctx.fillStyle = '#654321';
        ctx.fillRect(14, 20, 4, 12);
        
        // Windows
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(6, 16, 4, 4);
        ctx.fillRect(22, 16, 4, 4);
        
        // Window frames
        ctx.fillStyle = '#000';
        ctx.fillRect(7, 16, 1, 4);
        ctx.fillRect(8, 17, 2, 1);
        ctx.fillRect(23, 16, 1, 4);
        ctx.fillRect(24, 17, 2, 1);
        
        return canvas;
    }
    
    getAsset(name) {
        return this.assets[name] || null;
    }
}

// Enhanced Asset Manager
class AssetManager {
    constructor() {
        this.images = {};
        this.defaultGenerator = new DefaultAssetGenerator();
        this.loadedAssets = 0;
        this.totalAssets = 0;
        this.assetsToLoad = [];
    }
    
    loadImage(name, path) {
        this.totalAssets++;
        this.assetsToLoad.push({ name, path });
        
        const img = new Image();
        img.src = path;
        img.onload = () => {
            this.images[name] = img;
            this.loadedAssets++;
            if (this.loadedAssets === this.totalAssets) {
                console.log('✅ All custom assets loaded successfully!');
            }
        };
        img.onerror = () => {
            console.log(`⚠️  Failed to load ${name}, using default asset`);
            this.loadedAssets++;
            if (this.loadedAssets === this.totalAssets) {
                console.log('✅ Using default assets for missing files');
            }
        };
        
        return img;
    }
    
    loadAssets() {
        // Load player sprites
        this.loadImage('player', 'assets/sprites/player.png');
        this.loadImage('npc1', 'assets/sprites/npc1.png');
        this.loadImage('npc2', 'assets/sprites/npc2.png');
        this.loadImage('npc3', 'assets/sprites/npc3.png');
        this.loadImage('npc4', 'assets/sprites/npc4.png');
        this.loadImage('npc5', 'assets/sprites/npc5.png');
        this.loadImage('npc6', 'assets/sprites/npc6.png');
        this.loadImage('npc7', 'assets/sprites/npc7.png');
        
        // Load battle background
        this.loadImage('battle-background', 'assets/battle/battle-background.png');
        
        // Load tile textures
        this.loadImage('tiles_grass', 'assets/tiles/grass.png');
        this.loadImage('tiles_path', 'assets/tiles/path.png');
        this.loadImage('tiles_floor', 'assets/tiles/floor.png');
        this.loadImage('tiles_wall', 'assets/tiles/wall.png');
        this.loadImage('tiles_water', 'assets/tiles/water.png');
        this.loadImage('tiles_tree', 'assets/tiles/tree.png');
        this.loadImage('tiles_house', 'assets/tiles/house.png');
    }
    
    getImage(name) {
        // First try to get custom loaded image
        if (this.images[name] && this.images[name].complete) {
            return this.images[name];
        }
        
        // Fall back to default generated asset
        const defaultAsset = this.defaultGenerator.getAsset(name);
        if (defaultAsset) {
            return defaultAsset;
        }
        
        // Final fallback to null
        return null;
    }
    
    isLoaded() {
        return this.loadedAssets === this.totalAssets && this.totalAssets > 0;
    }
    
    getLoadingStatus() {
        if (this.totalAssets === 0) return 'No assets to load';
        return `${this.loadedAssets}/${this.totalAssets} assets loaded`;
    }
}