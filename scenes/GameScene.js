export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  preload() {
    this.load.image("back", "assets/Background.png");

    this.load.image("bucket", "assets/bucket.png");
    this.load.image("treasure", "assets/treasure.png");
    this.load.image("ball", "assets/baby.png");
    this.load.image("barrel", "assets/barrel.png"); 
    this.load.image("progressBar", "assets/progress bar.png");
    this.load.image("slot", "assets/frame.png");
    this.load.image("board", "assets/Wooden_board.png");
    this.load.image("forestLogo", "assets/forest_logo.png");
    this.load.image("downloadBtn", "assets/Download_Button.png");
    
  }

  create() {
    const { width, height } = this.scale;

    // ✅ Background full fit
    this.bg = this.add.image(0, 0, "back").setOrigin(0, 0);
    this.bg.setDisplaySize(width, height);

    this.itemsList = ["bucket", "treasure", "ball", "barrel"];
    this.selectedItems = [];
    this.slotImages = [];

    this.itemCount = {
      bucket: 0,
      treasure: 0,
      ball: 0,
      barrel: 0
    };

    this.createTopFrame();
    this.createSlots();

    this.totalItems = 18;
    this.collectedCount = 0;

    this.spawnItems();

    this.itemsList.forEach(type => this.updateCounter(type));

    this.logo = this.add.image(width - 20, 20, "forestLogo")
      .setOrigin(1, 0); 
    this.logo.setScale(0.3);
    this.logo.setScrollFactor(0); 

    this.downloadBtn = this.add.image(width , height - 20, "downloadBtn")
      .setOrigin(1, 1.01); 
    this.downloadBtn.setScale(0.28);
    this.downloadBtn.setScrollFactor(0);

    this.isWin = false;

    this.createInstruction();
  }

  createInstruction() {
    const { width, height } = this.scale;
    this.instructionText = this.add.text(width / 2, height / 2 + 50, "CHOOSE 3 IDENTICALS", {
      fontSize: "36px",
      fontFamily: "Arial Black",
      color: "#ffffff",
      stroke: "#000000",
      strokeThickness: 6
    }).setOrigin(0.5);

    this.tweens.add({
      targets: this.instructionText,
      scale: 1.1,
      duration: 600,
      yoyo: true,
      repeat: -1
    });
  }

  resize(gameSize) {
    const { width, height } = gameSize;
    if (this.bg) {
      this.bg.setDisplaySize(width, height);
    }
    if (this.logo) {
      this.logo.setPosition(width - 20, 20);
    }
    if (this.downloadBtn) {
      this.downloadBtn.setPosition(width, height - 20);
    }
    if (this.progress) {
      this.progress.setPosition(width / 2, 20);
    }
    if (this.healthText) {
      this.updateHealth(); // This will reposition it correctly based on current width
    }
    if (this.instructionText) {
      this.instructionText.setPosition(width / 2, height / 2 + 50);
    }
    if (this.board) {
      this.board.setPosition(width / 2, height - 60);
      this.board.setDisplaySize(width * 0.5, 80);
    }
    // resize slots
    const boxCount = 6;
    const spacing = 100; // Match increased spacing
    const startX = width / 2 - ((boxCount - 1) * spacing) / 2;
    const y = height - 70;
    if (this.slots) {
      this.slots.forEach((slot, i) => {
        slot.x = startX + i * spacing;
        slot.y = y;
      });
    }
    if (this.slotImages) {
      this.slotImages.forEach((obj, index) => {
        if (this.slots[index]) {
          obj.img.setPosition(this.slots[index].x, this.slots[index].y);
        }
      });
    }
    // clamp spawned items
    if (this.spawnedItems) {
      this.spawnedItems.forEach(item => {
        if (item.active) {
          let clampedX = Phaser.Math.Clamp(item.x, 150, width - 150);
          let clampedY = Phaser.Math.Clamp(item.y, 200, height - 150);
          if (item.x !== clampedX || item.y !== clampedY) {
            item.setPosition(clampedX, clampedY);
          }
        }
      });
    }
  }

  // ✅ TOP UI
 createTopFrame() {
  const startX = 20;   
  const y = 80;        
  const spacing = 60;

  this.topUI = {};

  this.itemsList.forEach((type, i) => {
    const x = startX + i * spacing;

    const frame = this.add.image(x, y, "slot").setDisplaySize(65, 92);

    const icon = this.add.image(x, y - 5, type).setScale(0.4);

    const text = this.add.text(x, y + 25, "0", {
      fontSize: "16px",
      color: "#000",
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.topUI[type] = { frame, icon, text };
  });

  
}

  updateTopUIPositions() {
    const startX = 50;
    const spacing = 65;
    let index = 0;

    this.itemsList.forEach(type => {
      const ui = this.topUI[type];

      if (this.itemCount[type] > 0) {
        const x = startX + index * spacing;

        this.tweens.add({ targets: ui.frame, x, y: 70, duration: 200 });
        this.tweens.add({ targets: ui.icon, x, y: 62, duration: 200 });
        this.tweens.add({ targets: ui.text, x, y: 100, duration: 200 });

        index++;
      }
    });
  }

  updateCounter(type) {
    const count = this.itemCount[type];
    const ui = this.topUI[type];

    ui.text.setText(count);

    const visible = count > 0;
    ui.frame.setVisible(visible);
    ui.icon.setVisible(visible);
    ui.text.setVisible(visible);

    this.updateTopUIPositions();
  }

  // ✅ BOTTOM SLOTS
  createSlots() {
    const { width, height } = this.scale;

    this.slots = [];
    const boxCount = 6;
    const spacing = 110; // Increased spacing
    const startX = width / 2 - ((boxCount - 1) * spacing) / 2;
    const y = height - 70;

    for (let i = 0; i < boxCount; i++) {
      this.slots.push({
        x: startX + i * spacing,
        y
      });
    }


  this.progress = this.add.image(width / 2, 20, "progressBar")
    .setOrigin(0.5, 0);

  this.progress.setDisplaySize(440, 100); 

  this.healthText = this.add.text(width / 2, 70, "0%", {
    fontSize: "28px",
    color: "#ffffff",
    fontStyle: "bold",
    stroke: "#000000",
    strokeThickness: 4
  }).setOrigin(0.5);

  this.board = this.add.image(width / 2, height - 60, "board")
  .setOrigin(0.5, 0.5)
  .setDisplaySize(width * 0.5, 80);
  }

  updateHealth() {
    if (!this.healthText) return;
    const percentage = Math.floor((this.collectedCount / this.totalItems) * 100);
    this.healthText.setText(`${percentage}%`);

    const { width } = this.scale;
    const barWidth = 360; // Approximate internal width of the progress bar
    const startX = (width / 2) - (barWidth / 2);
    const endX = (width / 2) + (barWidth / 2);
    
    // Position text horizontally based on percentage
    const currentX = startX + (percentage / 100) * barWidth;
    this.healthText.setX(currentX);

    // Color feedback
    if (percentage < 30) {
      this.healthText.setColor("#ff0000"); // Red
    } else if (percentage < 70) {
      this.healthText.setColor("#ffff00"); // Yellow
    } else {
      this.healthText.setColor("#00ff00"); // Green
    }

    if (percentage >= 100) {
      this.showWinText();
    }
  }

  showWinText() {
    if (this.isWin) return;
    this.isWin = true;

    const { width, height } = this.scale;
    const winText = this.add.text(width / 2, height / 2, "YOU WIN!", {
      fontSize: "84px",
      fontFamily: "Arial Black",
      color: "#ffffff",
      stroke: "#ffd700",
      strokeThickness: 8,
      shadow: { blur: 20, color: "#ffd700", fill: true }
    }).setOrigin(0.5).setScale(0);

    this.tweens.add({
      targets: winText,
      scale: 1,
      angle: 360,
      duration: 800,
      ease: "Back.easeOut"
    });

    // Option: restart after 3 seconds
    this.time.delayedCall(3000, () => {
      this.scene.start("LoadingScene");
    });
  }

  spawnItems() {
    const { width, height } = this.scale;
    const marginX = 150;
    this.spawnedItems = [];

    for (let i = 0; i < 18; i++) {
      const type = Phaser.Utils.Array.GetRandom(this.itemsList);

      const x = Phaser.Math.Between(marginX, width - marginX);
      const y = Phaser.Math.Between(200, height - 150);

      const item = this.add.image(x, y, type).setScale(0.5);
      this.spawnedItems.push(item);

      item.setData("type", type);
      item.setInteractive();

      this.itemCount[type]++;
      this.updateCounter(type);

      item.on("pointerdown", () => this.selectItem(item));
    }
  }

  // ✅ SELECT ITEM
  selectItem(item) {
    if (this.instructionText) {
      this.instructionText.destroy();
      this.instructionText = null;
    }

    if (this.selectedItems.length >= 6) return;

    const type = item.getData("type");

    item.disableInteractive();
    item.setVisible(false);

    this.itemCount[type]--;
    this.updateCounter(type);

    this.collectedCount++;
    this.updateHealth();

    this.selectedItems.push(type);

    const index = this.selectedItems.length - 1;
    const slot = this.slots[index];

    const img = this.add.image(slot.x, slot.y, type)
      .setScale(0.35);

    this.slotImages.push({ type, img });

    this.checkMatch();

    if (this.selectedItems.length >= 6) {
      this.time.delayedCall(500, () => {
        this.scene.start("FailScene");
      });
    }
  }

  // ✅ MATCH CHECK
  checkMatch() {
    const count = {};

    this.selectedItems.forEach(item => {
      count[item] = (count[item] || 0) + 1;
    });

    for (let key in count) {
      if (count[key] >= 3) {
        this.removeMatched(key);
        break;
      }
    }
  }

  // ✅ REMOVE MATCH
  removeMatched(type) {
    let removed = 0;

    this.selectedItems = this.selectedItems.filter(item => {
      if (item === type && removed < 3) {
        removed++;
        return false;
      }
      return true;
    });

    let removedUI = 0;

    this.slotImages = this.slotImages.filter(obj => {
      if (obj.type === type && removedUI < 3) {
        obj.img.destroy();
        removedUI++;
        return false;
      }
      return true;
    });

    this.refreshSlots();
  }

  // ✅ REFRESH SLOTS
  refreshSlots() {
    this.slotImages.forEach(obj => obj.img.destroy());
    this.slotImages = [];

    this.selectedItems.forEach((type, index) => {
      const img = this.add.image(
        this.slots[index].x,
        this.slots[index].y,
        type
      ).setScale(0.4);

      this.slotImages.push({ type, img });
    });
  }
}