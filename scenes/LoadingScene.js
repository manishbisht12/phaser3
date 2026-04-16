export default class LoadingScene extends Phaser.Scene {
  constructor() {
    super("LoadingScene");
  }

  preload() {
    this.loadAssets();
  }

  create() {
    this.setBackground();
    this.createPattern();
    this.createUI();
    this.createAnimations();
    this.createText();
      this.input.on("pointerdown", () => {
    this.scene.start("GameScene");
  });

  this.time.delayedCall(2000, () => {
    this.scene.start("GameScene");
  });

  this.scale.on('resize', this.resize, this);
  }

  resize(gameSize) {
    const { width, height } = gameSize;
    if (this.pattern) {
      this.pattern.setSize(width, height);
    }
    if (this.gear) {
      this.gear.setPosition(width / 2 + 80, height / 2);
    }
    if (this.play) {
      this.play.setPosition(width / 2, height / 2);
    }
    if (this.playableText) {
      this.playableText.setPosition(width / 2, height - 80);
    }
  }

  loadAssets() {
    this.load.image("bg", "assets/bg.png");
    this.load.image("play", "assets/play.svg");
    this.load.image("setting", "assets/2.png");
  }


  setBackground() {
    this.cameras.main.setBackgroundColor("#0a1d2d");
  }

 
  createPattern() {
    const { width, height } = this.scale;

    this.pattern = this.add
      .tileSprite(0, 0, width, height, "bg")
      .setOrigin(0, 0)
      .setAlpha(0.2);

    this.pattern.tileScaleX = 0.8;
    this.pattern.tileScaleY = 0.8;
  }


  createUI() {
    const { width, height } = this.scale;

    this.gear = this.add
      .image(width / 2 + 80, height / 2, "setting")
      .setScale(0.4)
      .setTintFill(0xffffff);

    this.play = this.add
      .image(width / 2, height / 2, "play")
      .setScale(1.2)
      .setTintFill(0xffa500);
  }

  createAnimations() {
    this.tweens.add({
      targets: this.play,
      scale: 1.3,
      duration: 800,
      yoyo: true,
      repeat: -1
    });

    this.tweens.add({
      targets: this.gear,
      angle: 360,
      duration: 3000,
      repeat: -1
    });
  }


  createText() {
    const { width, height } = this.scale;

    this.playableText = this.add.text(width / 2, height - 80, "PLAYABLE FACTORY", {
      fontSize: "32px",
      color: "#ffffff",
      fontStyle: "bold"
    }).setOrigin(0.5);
  }
}