# Code Quest RPG - Asset Guide

## 🎮 Game Updates
✅ **Random encounter rates decreased** - Much less frequent encounters for better gameplay
✅ **Asset system implemented** - Full support for custom sprites and tiles

## 📁 How to Add Assets

### Directory Structure
```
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
```

### Requirements
- **All assets**: 32x32 pixels
- **Format**: PNG with transparency
- **Style**: Pixel art recommended
- **Sprites**: Character should face down by default
- **Tiles**: Seamless textures work best

### Creating Assets

#### 🎨 Recommended Tools
- **Free**: Piskel (online), Aseprite (paid), GIMP
- **Simple**: MS Paint, Photoshop

#### 📐 Sprite Templates
**Player Character**:
- Main body: Center 16x24 pixels
- Head: Top 8x8 pixels
- Clear background (transparent)

**NPC Sprites**:
- Similar size to player
- Distinctive colors/shapes for each type
- Can be single static images

**Tile Types**:
- **Grass**: Green texture, can have patterns
- **Path**: Brown/gray, worn look
- **Floor**: Stone/wood texture
- **Wall**: Brick/stone texture
- **Water**: Animated blue if possible
- **Tree**: Green with trunk
- **House**: Building facade

### 🔄 How It Works

1. **Fallback System**: Game works without any assets (uses colored rectangles)
2. **Auto-loading**: Assets load automatically when present
3. **No errors**: Missing assets won't break the game
4. **Instant update**: Refresh browser to load new assets

### 🎯 Asset Creation Tips

#### Player Character
```
Stick figure or simple character:
  O  <- Head
 /|\\ <- Body
 / \\ <- Legs
```

#### Simple NPC Ideas
- **Bug Hunter**: Green character with bug net
- **Code Monkey**: Monkey with laptop
- **Script Kiddie**: Small character with spray paint
- **Dev Ops**: Character with gear/wrench
- **Data Miner**: Character with pickaxe
- **Cloud Architect**: Character with cloud
- **AI Master**: Robot/advanced character

#### Tile Ideas
- **Grass**: Green squares with texture
- **Path**: Light brown/dirt path
- **Floor**: Gray stone tiles
- **Wall**: Dark brown/gray bricks
- **Water**: Blue with wave pattern
- **Tree**: Green circles on brown trunks
- **House**: Simple building shapes

### 🚀 Quick Start

1. Create the folder structure
2. Add even 1-2 simple assets to test
3. Open `index.html` in browser
4. Check console for loading status
5. See assets appear in game!

### 📊 Progress Tracking

The console will show:
```
All assets loaded!
```

When all assets are successfully loaded.

### 🎮 Game Features with Assets

- **Animated player**: Direction indicators and movement animation
- **Enhanced battles**: NPC sprites replace emojis
- **Rich environments**: Textured tiles instead of colors
- **Better immersion**: Custom art style throughout

---

## 🎯 Current Game Stats

### Encounter Rates (Decreased)
- **Route 1**: 0.8% (was 2%)
- **Route 2**: 1.2% (was 3%)
- **Cooldown**: 5 seconds between encounters

### Maps Enhanced
- **More variety**: Trees, houses, decorations
- **Better tile types**: Grass, water, walls, floors
- **Visual interest**: Each area has unique look

### Battle System
- **Programmer NPCs**: 7 different enemy types
- **Difficulty scaling**: HP and damage increase by area
- **Smart sprites**: Uses custom images when available

---

**Ready to customize your game!** 🎨🎮