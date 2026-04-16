export default class FailScene extends Phaser.Scene {
  constructor() {
    super("FailScene");
  }

  preload() {
    // ✅ add this (important)
    this.load.image("failImg", "assets/Fail.png");
  }

  create() {
    const { width, height } = this.scale;

    // ✅ Background
    this.cameras.main.setBackgroundColor("#0a1d2d");

    if (this.textures.exists("bg")) {
      this.bgPattern = this.add.tileSprite(0, 0, width, height, "bg")
        .setOrigin(0, 0)
        .setAlpha(0.1);
    }

    // ✅ Main container
    const container = this.add.container(width / 2, height / 2);
    this.mainContainer = container;

    // ✅ FAIL IMAGE (MAIN)
    const failImage = this.add.image(0, -120, "failImg")
      .setOrigin(0.5)
      .setScale(0.5);

    container.add(failImage);

    // 🔥 Animation (pop effect)
    failImage.setScale(0);
    this.tweens.add({
      targets: failImage,
      scale: 0.5,
      duration: 600,
      ease: "Back.easeOut"
    });

    // ✅ Title
    const failText = this.add.text(0, 40, "LEVEL FAILED", {
      fontSize: "64px",
      fontFamily: "Arial Black",
      color: "#ffffff",
      stroke: "#ff4b2b",
      strokeThickness: 4,
      shadow: { blur: 15, color: "#ff4b2b", fill: true }
    }).setOrigin(0.5);

    container.add(failText);

    // ✅ Subtitle
    const reasonText = this.add.text(0, 110, "Your slots are full!", {
      fontSize: "24px",
      color: "#aaaaaa",
      fontStyle: "italic"
    }).setOrigin(0.5);

    container.add(reasonText);

    // ✅ Button background
    const btnBg = this.add.graphics();
    btnBg.fillStyle(0xff4b2b, 1);
    btnBg.fillRoundedRect(-120, 160, 240, 70, 35);
    container.add(btnBg);

    // ✅ Button text
    const restartBtn = this.add.text(0, 195, "TRY AGAIN", {
      fontSize: "32px",
      fontFamily: "Arial Black",
      color: "#ffffff"
    })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    container.add(restartBtn);

    // 🔥 Hover effect
    restartBtn.on("pointerover", () => {
      this.tweens.add({
        targets: [restartBtn, btnBg],
        scale: 1.05,
        duration: 100
      });
    });

    restartBtn.on("pointerout", () => {
      this.tweens.add({
        targets: [restartBtn, btnBg],
        scale: 1,
        duration: 100
      });
    });

    // 🔥 Click action
    restartBtn.on("pointerdown", () => {
      this.cameras.main.fadeOut(500, 0, 0, 0);
      this.cameras.main.once("camerafadeoutcomplete", () => {
        this.scene.start("GameScene");
      });
    });

    // ✅ Entrance animation
    container.setAlpha(0);
    this.tweens.add({
      targets: container,
      alpha: 1,
      y: height / 2,
      duration: 800,
      ease: "Power2"
    });

    this.scale.on('resize', this.resize, this);
  }

  resize(gameSize) {
    const { width, height } = gameSize;

    if (this.bgPattern) {
      this.bgPattern.setSize(width, height);
    }

    if (this.mainContainer) {
      this.mainContainer.setPosition(width / 2, height / 2);
    }
  }
}